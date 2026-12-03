import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.object({})),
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
      v.object({
        viewId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        additionalOrder: v.optional(v.string()),
        useDeferredColumns: v.optional(v.string()),
        maxRows: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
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
              schema: resolver(v.object({})),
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
      v.partial(
        v.object({
          viewId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          separator: v.string(),
          secondarySeparator: v.string(),
          additionalOrder: v.string(),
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
              schema: resolver(ViewDetailsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns current view's detailed information, suitable for browser.",
      tags: ['Browser'],
    }),
    validator('param', v.object({ className: v.string() })),
    validator('query', v.object({ placeName: v.optional(v.string(), 'default') })),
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
              schema: resolver(ViewDetailsDTOSchema),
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
      v.object({
        className: v.string(),
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('query', v.object({ placeName: v.optional(v.string(), 'default') })),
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
              schema: resolver(ViewDetailsDTOSchema),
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
      v.object({
        className: v.string(),
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        'place name (denotes specific place in system with the table)': v.optional(
          v.string(),
          'default',
        ),
      }),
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
              schema: resolver(ViewsBriefDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns views' brief.",
      tags: ['Browser'],
    }),
    validator('param', v.object({ className: v.string() })),
    validator('query', v.object({ placeName: v.optional(v.string(), 'default') })),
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
              schema: resolver(ViewWithIdDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates view for given class.',
      tags: ['Browser'],
    }),
    validator('param', v.object({ className: v.string() })),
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
              schema: resolver(ViewDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(ViewDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(v.array(ColumnDTOSchema)),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(v.array(ColumnDTOSchema)),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(v.array(ColumnDTOSchema)),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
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
              schema: resolver(v.object({})),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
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
              schema: resolver(v.object({})),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columnName: v.string(),
      }),
    ),
    validator('json', v.object({})),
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
              schema: resolver(FilterDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(FilterDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(v.object({})),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        filterProperty: v.string(),
      }),
    ),
    validator('json', FilterPropertyDTOSchema),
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
              schema: resolver(OrderDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(OrderDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(PermissionsDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(PermissionsDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', PermissionsDTOSchema),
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
              schema: resolver(SettingsDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(SettingsDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', SettingsDTOSchema),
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
              schema: resolver(LocalSettingsDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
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
              schema: resolver(LocalSettingsDTOSchema),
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
      v.object({
        viewId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', LocalSettingsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
