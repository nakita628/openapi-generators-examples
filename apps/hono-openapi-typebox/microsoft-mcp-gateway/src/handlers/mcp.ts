import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  McpRequestSchema,
  McpResponseResponse,
  McpBadRequestResponse,
  McpMethodNotAllowedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const mcpHandler = new Hono().post(
  '/mcp',
  describeRoute({
    summary: 'Send a stateless MCP request to the tool gateway',
    description:
      'Requires MCP 2026-07-28. Every request is independently authorized; no initialize handshake or transport session is supported. Caller-filtered tool catalogs are private. Annotated tool parameters require matching Mcp-Param-* headers. GET and DELETE are not supported.',
    responses: {
      '200': McpResponseResponse,
      '400': McpBadRequestResponse,
      '401': { description: 'Authentication required' },
      '403': { description: 'Access denied or supplied Origin not allowed' },
      '404': { description: 'Unknown MCP method; backend JSON-RPC error is preserved' },
      '405': McpMethodNotAllowedResponse,
      '503': { description: 'No ready tool gateway instances' },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'mcp-protocol-version': Type.Literal('2026-07-28'),
        'mcp-method': Type.String(),
        'mcp-name': Type.Optional(Type.String()),
        accept: Type.String({ examples: ['application/json, text/event-stream'] }),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(McpRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
