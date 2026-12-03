import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServiceErrorSchema,
  TransferInstrumentSchema,
  TransferInstrumentInfoSchema,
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

export const transferInstrumentsHandler = new Hono()
  .post(
    '/transferInstruments',
    describeRoute({
      tags: ['Transfer instruments'],
      summary: 'Create a transfer instrument',
      description:
        'Creates a transfer instrument. \n\nA transfer instrument is a bank account that a legal entity owns. Adyen performs verification checks on the transfer instrument as required by payment industry regulations. We inform you of the verification results through webhooks or API responses.\n\nWhen the transfer instrument passes the verification checks, you can start sending funds from the balance platform to the transfer instrument (such as payouts).\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-transferInstruments',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferInstrumentSchema)),
              examples: {
                createTransferInstrumentEUR: {
                  $ref: '#/components/examples/post-transferInstruments-createTransferInstrumentEUR-200',
                },
                createTransferInstrumentUK: {
                  $ref: '#/components/examples/post-transferInstruments-createTransferInstrumentUK-200',
                },
                createTransferInstrumentUSD: {
                  $ref: '#/components/examples/post-transferInstruments-createTransferInstrumentUSD-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-requested-verification-code': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(TransferInstrumentInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transferInstruments/:id',
    describeRoute({
      tags: ['Transfer instruments'],
      summary: 'Get a transfer instrument',
      description:
        'Returns the details of a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-transferInstruments-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferInstrumentSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-transferInstruments-id-success-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transferInstruments/:id',
    describeRoute({
      tags: ['Transfer instruments'],
      summary: 'Delete a transfer instrument',
      description:
        'Deletes a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'delete-transferInstruments-id',
      responses: {
        '204': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transferInstruments/:id',
    describeRoute({
      tags: ['Transfer instruments'],
      summary: 'Update a transfer instrument',
      description:
        'Updates a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'patch-transferInstruments-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferInstrumentSchema)),
              examples: {
                updateTransferInstrument: {
                  $ref: '#/components/examples/patch-transferInstruments-id-updateTransferInstrument-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-requested-verification-code': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(TransferInstrumentInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
