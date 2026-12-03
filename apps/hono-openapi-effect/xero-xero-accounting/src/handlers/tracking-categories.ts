import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  TrackingCategoriesSchema,
  TrackingCategorySchema,
  TrackingOptionsSchema,
  TrackingOptionSchema,
  _400ErrorResponse,
} from '../components'

export const trackingCategoriesHandler = new Hono()
  .get(
    '/TrackingCategories',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getTrackingCategories',
      summary: 'Retrieves tracking categories and options',
      responses: {
        '200': {
          description:
            'Success - return response of type TrackingCategories array of TrackingCategory',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingCategoriesSchema)),
              example: {
                Id: 'cec55068-8061-48e5-ac83-c77e7c54cf3d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555085855047)/',
                TrackingCategories: [
                  {
                    Name: 'BarFoo',
                    Status: 'ACTIVE',
                    TrackingCategoryID: '22f10184-0deb-44ae-a312-b1f6ea70e51f',
                    Options: [],
                  },
                  {
                    Name: 'HelloWorld',
                    Status: 'ACTIVE',
                    TrackingCategoryID: '0c9fce3e-a111-4d99-803a-62cf3f40e633',
                    Options: [],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          includeArchived: Schema.optionalKey(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TrackingCategories',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'createTrackingCategory',
      summary: 'Create tracking categories',
      responses: {
        '200': {
          description:
            'Success - return response of type TrackingCategories array of newly created TrackingCategory',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingCategoriesSchema)),
              example: {
                Id: '1a9f8e03-9916-4a42-93a9-e8fa4902d49c',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555085855988)/',
                TrackingCategories: [
                  {
                    Name: 'FooBar',
                    Status: 'ACTIVE',
                    TrackingCategoryID: 'b1df776b-b093-4730-b6ea-590cca40e723',
                    Options: [],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TrackingCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/TrackingCategories/:TrackingCategoryID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getTrackingCategory',
      summary:
        'Retrieves specific tracking categories and options using a unique tracking category Id',
      responses: {
        '200': {
          description:
            'Success - return response of type TrackingCategories array of specified TrackingCategory',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingCategoriesSchema)),
              example: {
                Id: 'b75b8862-39c0-45a8-82b8-30ab4831996b',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555085855442)/',
                TrackingCategories: [
                  {
                    Name: 'Foo41157',
                    Status: 'DELETED',
                    TrackingCategoryID: '22f10184-0deb-44ae-a312-b1f6ea70e51f',
                    Options: [],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'updateTrackingCategory',
      summary: 'Updates a specific tracking category',
      responses: {
        '200': {
          description:
            'Success - return response of type TrackingCategories array of updated TrackingCategory',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingCategoriesSchema)),
              example: {
                Id: '55438774-f87d-4731-b586-799cf0f914ed',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555085856275)/',
                TrackingCategories: [
                  {
                    Name: 'BarFoo',
                    Status: 'ACTIVE',
                    TrackingCategoryID: 'b1df776b-b093-4730-b6ea-590cca40e723',
                    Options: [],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TrackingCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'deleteTrackingCategory',
      summary: 'Deletes a specific tracking category',
      responses: {
        '200': {
          description:
            'Success - return response of type TrackingCategories array of deleted TrackingCategory',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingCategoriesSchema)),
              example: {
                Id: 'ca7f8145-c8a5-4366-a2fb-784edc0cfbb7',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555086457922)/',
                TrackingCategories: [
                  {
                    Name: 'Foo46189',
                    Status: 'DELETED',
                    TrackingCategoryID: '0390bdfd-94f2-49d6-b7a0-4a38c46ebf03',
                    Options: [],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/TrackingCategories/:TrackingCategoryID/Options',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'createTrackingOptions',
      summary: 'Creates options for a specific tracking category',
      responses: {
        '200': {
          description:
            'Success - return response of type TrackingOptions array of options for a specified category',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingOptionsSchema)),
              example: {
                Id: '923be702-d124-4f5c-a568-760906538d8e',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555085857061)/',
                Options: [
                  {
                    TrackingOptionID: '34669548-b989-487a-979f-0787d04568a2',
                    Name: 'Bar40423',
                    Status: 'ACTIVE',
                    HasValidationErrors: false,
                    IsDeleted: false,
                    IsArchived: false,
                    IsActive: true,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TrackingOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'updateTrackingOptions',
      summary: 'Updates a specific option for a specific tracking category',
      responses: {
        '200': {
          description:
            'Success - return response of type TrackingOptions array of options for a specified category',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingOptionsSchema)),
              example: {
                Id: '923be702-d124-4f5c-a568-760906538d8e',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555085857061)/',
                Options: [
                  {
                    TrackingOptionID: '34669548-b989-487a-979f-0787d04568a2',
                    Name: 'Bar40423',
                    Status: 'ACTIVE',
                    HasValidationErrors: false,
                    IsDeleted: false,
                    IsArchived: false,
                    IsActive: true,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrackingCategoryID: Schema.String.check(Schema.isUUID()),
          TrackingOptionID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TrackingOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/TrackingCategories/:TrackingCategoryID/Options/:TrackingOptionID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'deleteTrackingOptions',
      summary: 'Deletes a specific option for a specific tracking category',
      responses: {
        '200': {
          description:
            'Success - return response of type TrackingOptions array of remaining options for a specified category',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TrackingOptionsSchema)),
              example: {
                Id: 'd985866e-0831-418f-a07c-4d843ff66d25',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1555085857338)/',
                Options: [
                  {
                    TrackingOptionID: '34669548-b989-487a-979f-0787d04568a2',
                    Name: 'Bar40423',
                    Status: 'DELETED',
                    HasValidationErrors: false,
                    IsDeleted: true,
                    IsArchived: false,
                    IsActive: false,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrackingCategoryID: Schema.String.check(Schema.isUUID()),
          TrackingOptionID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
