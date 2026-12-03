import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ColumnDTOSchema,
  FilterDTOSchema,
  FilterPropertyDTOSchema,
  LocalSettingsDTOSchema,
  OrderDTOSchema,
  PermissionsDTOSchema,
  SettingsDTOSchema,
  ViewDTOSchema,
  ViewDetailsDTOSchema,
  ViewWithIdDTOSchema,
  ViewsBriefDTOSchema,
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

export const browserHandler = new Hono()
  .get(
    '/browser',
    describeRoute({
      description: 'Searches for data (ie. customer, task, etc) and returns it in a tabular form.',
      operationId: 'browseJSON',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/browseProjects.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Searches for data (ie. customer, task, etc) and returns it in a tabular form.',
      tags: ['Browser'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          viewId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          additionalOrder: Type.Optional(Type.String()),
          useDeferredColumns: Type.Optional(Type.String()),
          maxRows: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/browser/csv',
    describeRoute({
      description: 'Searches for data (ie. customer, task, etc) and returns it in a CSV form.',
      operationId: 'browseCSV',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/exportToCSV.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Searches for data (ie. customer, task, etc) and returns it in a CSV form.',
      tags: ['Browser'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          viewId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          separator: Type.Optional(Type.String()),
          secondarySeparator: Type.Optional(Type.String()),
          additionalOrder: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/details/for/:className',
    describeRoute({
      description: "Returns current view's detailed information, suitable for browser.",
      operationId: 'getCurrentViewDetails',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/getCurrentDetails.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ViewDetailsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns current view's detailed information, suitable for browser.",
      tags: ['Browser'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ className: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ placeName: Type.Optional(Type.String({ default: 'default' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/details/for/:className/:viewId',
    describeRoute({
      description: "Returns view's detailed information, suitable for browser.",
      operationId: 'getViewDetails',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/getDetails.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ViewDetailsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns view's detailed information, suitable for browser.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          className: Type.String(),
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ placeName: Type.Optional(Type.String({ default: 'default' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/browser/views/details/for/:className/:viewId',
    describeRoute({
      description:
        'Selects given view as current and returns its detailed information, suitable for browser.',
      operationId: 'selectViewAndGetItsDetails',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/selectViewAndGetItsDetails.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ViewDetailsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary:
        'Selects given view as current and returns its detailed information, suitable for browser.',
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          className: Type.String(),
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'place name (denotes specific place in system with the table)': Type.Optional(
            Type.String({ default: 'default' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/for/:className',
    describeRoute({
      description: "Returns views' brief.",
      operationId: 'getViewsBrief',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/getViewsBrief.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ViewsBriefDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns views' brief.",
      tags: ['Browser'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ className: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ placeName: Type.Optional(Type.String({ default: 'default' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/browser/views/for/:className',
    describeRoute({
      description: 'Creates view for given class.',
      operationId: 'create',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/create.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ViewWithIdDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates view for given class.',
      tags: ['Browser'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ className: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId',
    describeRoute({
      description: "Returns all view's information (ie. name, columns, filters, etc).",
      operationId: 'get',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/get.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ViewDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns all view's information.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId',
    describeRoute({
      description: "Updates all view's information (ie. name, columns, filters, etc).",
      operationId: 'update',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/update.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ViewDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Updates all view's information.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/browser/views/:viewId',
    describeRoute({
      description: 'Removes a view. No content is returned upon success (204).',
      operationId: 'delete',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a view.',
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/columns',
    describeRoute({
      description: 'Returns columns defined in view.',
      operationId: 'getColumns',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/getColumns.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ColumnDTOSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns columns defined in view.',
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/columns',
    describeRoute({
      description: 'Updates columns in view.',
      operationId: 'updateColumns',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/updateColumns.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ColumnDTOSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates columns in view.',
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/browser/views/:viewId/columns/:columnName',
    describeRoute({
      description: 'Deletes a single column from view.',
      operationId: 'deleteColumn',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/deleteColumn.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ColumnDTOSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Deletes a single column from view.',
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          columnName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/columns/:columnName/settings',
    describeRoute({
      description:
        "Returns column's specific settings. For example when column describes money amount we can decide whether it should display currency or not.",
      operationId: 'getColumnSettings',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/getColumnSettings.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns column's specific settings.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          columnName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/columns/:columnName/settings',
    describeRoute({
      description:
        "Updates column's specific settings. For example when column describes money amount we can decide whether it should display currency or not.",
      operationId: 'updateColumnSettings',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/updateColumnSettings.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Success',
        },
      },
      summary: "Updates column's specific settings.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          columnName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/filter',
    describeRoute({
      description: "Returns view's filter.",
      operationId: 'getFilter',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/filter/getTextProperty.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilterDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns view's filter.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/filter',
    describeRoute({
      description: "Updates view's filter.",
      operationId: 'updateFilter',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/updateFilter.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilterDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Updates view's filter.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/filter/:filterProperty',
    describeRoute({
      description: "Updates view's filter property.",
      operationId: 'updateFilterProperty',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/updateFilterProperty.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Success',
        },
      },
      summary: "Updates view's filter property.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          filterProperty: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FilterPropertyDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/order',
    describeRoute({
      description: "Returns view's order settings.",
      operationId: 'getOrder',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/getOrder.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(OrderDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns view's order settings.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/order',
    describeRoute({
      description: "Updates view's order settings.",
      operationId: 'updateOrder',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/updateOrder.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(OrderDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Updates view's order settings.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/permissions',
    describeRoute({
      description: "Returns view's permissions.",
      operationId: 'getPermissions',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/getPermissions.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PermissionsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns view's permissions.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/permissions',
    describeRoute({
      description: "Updates view's permissions.",
      operationId: 'updatePermissions',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/updatePermissions.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PermissionsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Updates view's permissions.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PermissionsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/settings',
    describeRoute({
      description: "Returns view's settings (ie. name).",
      operationId: 'getSettings',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/browsers/views/getSettings.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(SettingsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns view's settings.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/settings',
    describeRoute({
      description: "Updates view's settings.",
      operationId: 'updateSettings',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/updateSettings.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(SettingsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Updates view's settings.",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SettingsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/browser/views/:viewId/settings/local',
    describeRoute({
      description: "Returns view's local settings (for current user).",
      operationId: 'getLocalSettings',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/getLocalSettings.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(LocalSettingsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns view's local settings (for current user).",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/browser/views/:viewId/settings/local',
    describeRoute({
      description: "Updates view's local settings (for current user).",
      operationId: 'updateLocalSettings',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/browsers/views/updateLocalSettings.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(LocalSettingsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Updates view's local settings (for current user).",
      tags: ['Browser'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          viewId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LocalSettingsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
