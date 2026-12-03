import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  CountOfSchema,
  CurrentKeySchema,
  ExpirySchema,
  FindCredentialsSchema,
  KeyViewSchema,
  ProductCreateModifySchema,
  ProductViewSchema,
  SubscriptionCreateModifySchema,
  SubscriptionViewSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/KeysApi/Current/:serial',
    describeRoute({
      operationId: 'KeysApi_Current',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CurrentKeySchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Custom/:serial',
    describeRoute({
      operationId: 'KeysApi_Custom',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Expiry/:serial',
    describeRoute({
      operationId: 'KeysApi_Expiry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ExpirySchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Find/:serial',
    describeRoute({
      operationId: 'KeysApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([KeyViewSchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi',
    describeRoute({
      operationId: 'ProductsApi_PatchProduct2',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/ProductsApi',
    describeRoute({
      operationId: 'ProductsApi_PatchProduct',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Count',
    describeRoute({
      operationId: 'ProductsApi_Count',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CountOfSchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ApiKeySchema])))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Find',
    describeRoute({
      operationId: 'ProductsApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductViewSchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/List',
    describeRoute({
      operationId: 'ProductsApi_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Array(ProductViewSchema))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ApiKeySchema])))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Save',
    describeRoute({
      operationId: 'ProductsApi_Save',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductViewSchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/:serial',
    describeRoute({
      operationId: 'ProductsApi_DeleteProduct2',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ProductsApi/:serial',
    describeRoute({
      operationId: 'ProductsApi_DeleteProduct',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/SubscriptionsApi',
    describeRoute({
      operationId: 'SubscriptionsApi_PutSubscription',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi',
    describeRoute({
      operationId: 'SubscriptionsApi_PutSubscription2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    describeRoute({
      operationId: 'SubscriptionsApi_Count',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CountOfSchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ApiCredentialsSchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    describeRoute({
      operationId: 'SubscriptionsApi_Disable2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    describeRoute({
      operationId: 'SubscriptionsApi_Disable',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    describeRoute({
      operationId: 'SubscriptionsApi_Enable2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    describeRoute({
      operationId: 'SubscriptionsApi_Enable',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    describeRoute({
      operationId: 'SubscriptionsApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionViewSchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/List',
    describeRoute({
      operationId: 'SubscriptionsApi_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Array(SubscriptionViewSchema))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    describeRoute({
      operationId: 'SubscriptionsApi_Save',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([KeyViewSchema]))),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/:serial',
    describeRoute({
      operationId: 'SubscriptionsApi_DeleteSubscription2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keep: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/SubscriptionsApi/:serial',
    describeRoute({
      operationId: 'SubscriptionsApi_DeleteSubscription',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keep: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
