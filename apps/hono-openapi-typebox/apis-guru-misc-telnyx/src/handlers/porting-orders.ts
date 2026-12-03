import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreatePortingOrderSchema,
  CreatePortingOrderCommentSchema,
  PortingOrderStatusSchema,
  PortingOrderTypeSchema,
  UpdatePortingOrderSchema,
  DownloadLOATemplateResponse,
  ListPortingOrderResponse,
  ListPortingOrderWithoutPaginationResponse,
  ListPortingOrdersActivationJobsResponse,
  ListPortingOrdersCommentsResponse,
  ListPortingOrdersExceptionTypesResponse,
  ShowPortingOrderResponse,
  ShowPortingOrdersActivationJobResponse,
  ShowPortingOrdersCommentResponse,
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

export const portingOrdersHandler = new Hono()
  .get(
    '/porting_orders',
    describeRoute({
      description: 'Returns a list of your porting order.',
      operationId: 'listPortingOrders',
      responses: {
        '200': ListPortingOrderResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all porting orders',
      tags: ['Porting Order'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_phone_numbers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'filter[status]': Type.Optional(PortingOrderStatusSchema),
          'filter[customer_reference]': Type.Optional(Type.String()),
          'filter[phone_numbers][country_code]': Type.Optional(Type.String()),
          'filter[phone_numbers][carrier_name]': Type.Optional(Type.String()),
          'filter[misc][type]': Type.Optional(PortingOrderTypeSchema),
          'filter[end_user][admin][entity_name]': Type.Optional(Type.String()),
          'filter[end_user][admin][auth_person_name]': Type.Optional(Type.String()),
          'filter[activation_settings][fast_port_eligible]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'filter[activation_settings][foc_datetime_requested][gt]': Type.Optional(Type.String()),
          'filter[activation_settings][foc_datetime_requested][lt]': Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('created_at'),
                Type.Literal('-created_at'),
                Type.Literal('activation_settings.foc_datetime_requested'),
                Type.Literal('-activation_settings.foc_datetime_requested'),
              ],
              { examples: ['created_at'] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders',
    describeRoute({
      description: 'Creates a new porting order object.',
      operationId: 'createPortingOrder',
      responses: {
        '201': ListPortingOrderWithoutPaginationResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Create a porting order',
      tags: ['Porting Order'],
    }),
    validator('json', toStandardSchemaV1(CreatePortingOrderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/exception_types',
    describeRoute({
      description: 'Returns a list of all possible exception types for a porting order.',
      operationId: 'listPortingOrdersExceptionTypes',
      responses: {
        '200': ListPortingOrdersExceptionTypesResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all exception types',
      tags: ['Porting Order'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id',
    describeRoute({
      description: 'Retrieves the details of an existing porting order.',
      operationId: 'getPortingOrder',
      responses: { '200': ShowPortingOrderResponse, '401': { description: 'Unauthorized' } },
      summary: 'Retrieve a porting order',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_phone_numbers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/porting_orders/:id',
    describeRoute({
      description: 'Request the cancellation of a porting order.',
      operationId: 'deletePortingOrder',
      responses: { '200': ShowPortingOrderResponse, '401': { description: 'Unauthorized' } },
      summary: 'Request cancellation',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/porting_orders/:id',
    describeRoute({
      description:
        'Edits the details of an existing porting order.\n\nAny or all of a porting order’s attributes may be included in the resource object included in a PATCH request.\n\nIf a request does not include all of the attributes for a resource, the system will interpret the missing attributes as if they were included with their current values. To explicitly set something to null, it must be included in the request with a null value.',
      operationId: 'updatePortingOrder',
      responses: {
        '200': ShowPortingOrderResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Edit a porting order',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdatePortingOrderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/activate',
    describeRoute({
      description: 'Activate every numbers of a porting order asynchronously.',
      operationId: 'activatePortingOrder',
      responses: {
        '202': ShowPortingOrdersActivationJobResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Activates every number on a porting order.',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/cancel',
    describeRoute({
      description: 'Cancel this porting order',
      operationId: 'cancelPortingOrder',
      responses: {
        '200': ShowPortingOrderResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Cancel this porting order',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/confirm',
    describeRoute({
      description: 'Confirm your porting order.',
      operationId: 'confirmPortingOrder',
      responses: {
        '200': ShowPortingOrderResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Confirms the porting order is ready to be actioned.',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/activation_jobs',
    describeRoute({
      description: 'Returns a list of your porting activation jobs.',
      operationId: 'listPortingOrdersActivationJobs',
      responses: {
        '200': ListPortingOrdersActivationJobsResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all porting activation jobs',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/activation_jobs/:activationJobId',
    describeRoute({
      description: 'Returns a porting activation job.',
      operationId: 'getPortingOrdersActivationJob',
      responses: {
        '200': ShowPortingOrdersActivationJobResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Retrieve a porting activation job',
      tags: ['Porting Order'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          activationJobId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/comments',
    describeRoute({
      description: 'Returns a list of all comments of a porting order.',
      operationId: 'listPortingOrdersComments',
      responses: {
        '200': ListPortingOrdersCommentsResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all comments of a porting order',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/comments',
    describeRoute({
      description: 'Creates a new comment for a porting order.',
      operationId: 'createPortingOrderComment',
      responses: {
        '201': ShowPortingOrdersCommentResponse,
        '401': { description: 'Unauthorized' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Create a comment for a porting order',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(CreatePortingOrderCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/loa_template',
    describeRoute({
      description: 'Download a porting order loa template',
      operationId: 'getPortingOrderLOATemplate',
      responses: { '200': DownloadLOATemplateResponse, '401': { description: 'Unauthorized' } },
      summary: 'Download a porting order loa template',
      tags: ['Porting Order'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
