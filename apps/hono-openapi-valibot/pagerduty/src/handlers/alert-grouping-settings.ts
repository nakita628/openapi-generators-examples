import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AlertGroupingSettingSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const alertGroupingSettingsHandler = new Hono()
  .get(
    '/alert_grouping_settings',
    describeRoute({
      tags: ['Alert Grouping Settings'],
      operationId: 'listAlertGroupingSettings',
      description:
        'List all of your alert grouping settings including both single service settings and global content based settings.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.read`\n',
      summary: 'List alert grouping settings',
      responses: {
        '200': {
          description: 'An array of alert grouping settings.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  alert_grouping_settings: v.pipe(
                    v.array(AlertGroupingSettingSchema),
                    v.description('The list of alert grouping settings your account has.'),
                  ),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    alert_grouping_settings: [
                      {
                        id: 'PJWA06X',
                        name: 'Example of Alert Grouping Setting',
                        description: 'This is an example of list of Alert Grouping Settings',
                        type: 'content_based',
                        config: {
                          time_window: 86400,
                          aggregate: 'all',
                          fields: [
                            'summary',
                            'component',
                            'custom_details.host',
                            'custom_details.field1.field2',
                          ],
                        },
                        services: [
                          { id: 'P0KJZ0A', name: 'Payment Service' },
                          { id: 'PA15YRT', name: 'Checkout Service' },
                        ],
                        created_at: '2022-12-13T19:55:01.171Z',
                        updated_at: '2023-08-24T18:29:35.630Z',
                      },
                    ],
                    after:
                      'g3QAAAACZAACaWRhB2QAC2luc2VydGVkX2F0dAAAAAlkAApfX3N0cnVjdF9fZAAURWxpeGlyLk5haXZlRGF0ZVRpbWVkAAhjYWxlbmRhcmQAE0VsaXhpci5DYWxlbmRhci5JU09kAANkYXlhA2QABGhvdXJhFGQAC21pY3Jvc2Vjb25kaAJiAAL81WEGZAAGbWludXRlYR5kAAVtb250aGEIZAAGc2Vjb25kYR5kAAR5ZWFyYgAAB',
                    before:
                      'g3QAAAACZAACaWRhCGQAC2luc2VydGVkX2F0dAAAAAlkAApfX3N0cnVjdF9fZAAURWxpeGlyLk5haXZlRGF0ZVRpbWVkAAhjYWxlbmRhcmQAE0VsaXhpci5DYWxlbmRhci5JU09kAANkYXlhA2QABGhvdXJhFGQAC21pY3Jvc2Vjb25kaAJiAANYzWEGZAAGbWludXRlYR5kAAVtb250aGEIZAAGc2Vjb25kYR5kAAR5ZWFyYgAAB',
                    limit: 25,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'query',
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alert_grouping_settings',
    describeRoute({
      tags: ['Alert Grouping Settings'],
      operationId: 'postAlertGroupingSettings',
      description:
        'Create a new Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nThis endpoint will be used to create an instance of AlertGroupingSettings for either one service or many services that are in the alert group setting.\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Create an Alert Grouping Setting',
      responses: {
        '201': {
          description: 'The new Alert Grouping Setting.',
          content: {
            'application/json': {
              schema: resolver(v.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    alert_grouping_setting: {
                      id: 'PZC4OM1',
                      name: 'Example of Alert Grouping Setting',
                      description: 'This Alert Grouping Setting is an example',
                      type: 'content_based',
                      config: {
                        time_window: 900,
                        aggregate: 'all',
                        fields: [
                          'summary',
                          'component',
                          'custom_details.host',
                          'custom_details.field1.field2',
                        ],
                      },
                      services: [
                        { id: 'P0KJZ0A', name: 'Payment Service' },
                        { id: 'PA15YRT', name: 'Checkout Service' },
                      ],
                      created_at: '2022-12-13T19:55:01.171Z',
                      updated_at: '2023-08-24T18:29:35.630Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alert_grouping_settings/:id',
    describeRoute({
      tags: ['Alert Grouping Settings'],
      operationId: 'getAlertGroupingSetting',
      description:
        'Get an existing Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.read`\n',
      summary: 'Get an Alert Grouping Setting',
      responses: {
        '200': {
          description: 'The Alert Grouping Setting.',
          content: {
            'application/json': {
              schema: resolver(v.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    alert_grouping_setting: {
                      id: 'PZC4OM1',
                      name: 'Example of Alert Grouping Setting',
                      description: 'This Alert Grouping Setting is an example',
                      type: 'content_based',
                      config: {
                        time_window: 900,
                        aggregate: 'all',
                        fields: [
                          'summary',
                          'component',
                          'custom_details.host',
                          'custom_details.field1.field2',
                        ],
                      },
                      services: [
                        { id: 'P0KJZ0A', name: 'Payment Service' },
                        { id: 'PA15YRT', name: 'Checkout Service' },
                      ],
                      created_at: '2022-12-13T19:55:01.171Z',
                      updated_at: '2023-08-24T18:29:35.630Z',
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/alert_grouping_settings/:id',
    describeRoute({
      tags: ['Alert Grouping Settings'],
      operationId: 'putAlertGroupingSetting',
      description:
        'Update an Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nif `services` are not provided in the request, then the existing services will not be removed from the setting.\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Update an Alert Grouping Setting',
      responses: {
        '200': {
          description: 'The updated Alert Grouping Setting.',
          content: {
            'application/json': {
              schema: resolver(v.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    alert_grouping_setting: {
                      id: 'PZC4OM1',
                      name: 'Example of Alert Grouping Setting',
                      description: 'This Alert Grouping Setting is an example',
                      type: 'content_based',
                      config: {
                        time_window: 900,
                        aggregate: 'all',
                        fields: [
                          'summary',
                          'component',
                          'custom_details.host',
                          'custom_details.field1.field2',
                        ],
                      },
                      services: [
                        { id: 'P0KJZ0A', name: 'Payment Service' },
                        { id: 'PA15YRT', name: 'Checkout Service' },
                      ],
                      created_at: '2022-12-13T19:55:01.171Z',
                      updated_at: '2023-08-24T18:29:35.630Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alert_grouping_settings/:id',
    describeRoute({
      tags: ['Alert Grouping Settings'],
      operationId: 'deleteAlertGroupingSetting',
      description:
        'Delete an existing Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Delete an Alert Grouping Setting',
      responses: {
        '204': { description: 'The Alert Grouping Setting was deleted successfully.' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
