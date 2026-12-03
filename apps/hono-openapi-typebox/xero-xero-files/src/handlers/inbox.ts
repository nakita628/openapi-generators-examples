import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FolderSchema } from '../components'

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

export const inboxHandler = new Hono().get(
  '/Inbox',
  describeRoute({
    security: [{ OAuth2: ['files', 'files.read'] }],
    tags: ['Files'],
    summary: 'Retrieves inbox folder',
    operationId: 'getInbox',
    description: 'Search for the user inbox',
    responses: {
      '200': {
        description: 'search results matching criteria',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(FolderSchema)),
            example:
              '{ "Name": "Inbox", "FileCount": 14, "Email": "xero.inbox.jpf4.6oo29retajkhtfus@xerofiles.com", "IsInbox": true, "Id": "bf924975-7097-46f2-a143-1ecfbab3c8c3" }',
          },
        },
      },
    },
  }),
  validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
