import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IpAccessResponseSchema,
  TraitGlobalErrors401Response,
  TraitGlobalErrors403Response,
  TraitGlobalErrors404Response,
  TraitGlobalErrors500Response,
} from '../components'

export const accessSettingsHandler = new Hono()
  .get(
    '/access_settings/activity',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all of the IP addresses that recently attempted to access your account either through the User Interface or the API.**',
      operationId: 'GET_access_settings-activity',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        allowed: false,
                        auth_method: 'Web',
                        first_at: 1444087966,
                        ip: '1.1.1.1',
                        last_at: 1444406672,
                        location: 'Australia',
                      },
                      {
                        allowed: false,
                        auth_method: 'Web',
                        first_at: 1444087505,
                        ip: '1.2.3.48',
                        last_at: 1444087505,
                        location: 'Mukilteo, Washington',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                v.object({
                  result: v.pipe(
                    v.array(
                      v.object({
                        allowed: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates if the IP address was granted access to the account.',
                          ),
                        ),
                        auth_method: v.pipe(
                          v.string(),
                          v.description('The authentication method used when attempting access.'),
                        ),
                        first_at: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'A Unix timestamp indicating when the first access attempt was made.',
                          ),
                        ),
                        ip: v.pipe(
                          v.string(),
                          v.description('The IP addressed used during the access attempt.'),
                        ),
                        last_at: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'A Unix timestamp indicating when the most recent access attempt was made',
                          ),
                        ),
                        location: v.pipe(
                          v.string(),
                          v.description(
                            'The geographic location from which the access attempt originated.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'An array containing the IPs that recently attempted to access your account.',
                    ),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all recent access attempts',
      tags: ['IP Access Management'],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access_settings/whitelist',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of IP addresses that are currently allowed to access your account.**\n\nEach IP address returned to you will have `created_at` and `updated_at` dates. Each IP will also be associated with an `id` that can be used to remove the address from your allow list.',
      operationId: 'GET_access_settings-whitelist',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        created_at: 1441824715,
                        id: 1,
                        ip: '192.168.1.1/32',
                        updated_at: 1441824715,
                      },
                      {
                        created_at: 1441824715,
                        id: 2,
                        ip: '192.168.1.2/32',
                        updated_at: 1441824715,
                      },
                      {
                        created_at: 1441824715,
                        id: 3,
                        ip: '192.168.1.3/32',
                        updated_at: 1441824715,
                      },
                    ],
                  },
                },
              },
              schema: resolver(IpAccessResponseSchema),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a list of currently allowed IPs',
      tags: ['IP Access Management'],
    }),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_settings/whitelist',
    describeRoute({
      description:
        '**This endpoint allows you to add one or more allowed IP addresses.**\n\nTo allow one or more IP addresses, pass them to this endpoint in an array. Once an IP address is added to your allow list, it will be assigned an `id` that can be used to remove the address. You can retrieve the ID associated with an IP using the "Retrieve a list of currently allowed IPs" endpoint.',
      operationId: 'POST_access_settings-whitelist',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        created_at: 1441824715,
                        id: 1,
                        ip: '192.168.1.1/32',
                        updated_at: 1441824715,
                      },
                      { created_at: 1441824715, id: 2, ip: '192.0.0.0/8', updated_at: 1441824715 },
                      {
                        created_at: 1441824715,
                        id: 3,
                        ip: '192.168.1.3/32',
                        updated_at: 1441824715,
                      },
                    ],
                  },
                },
              },
              schema: resolver(IpAccessResponseSchema),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Add one or more IPs to the allow list',
      tags: ['IP Access Management'],
    }),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          ips: v.pipe(
            v.array(
              v.object({
                ip: v.pipe(v.string(), v.description('An IP address that you want to allow.')),
              }),
            ),
            v.description('An array containing the IP(s) you want to allow.'),
          ),
        }),
        v.metadata({
          examples: [
            { ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_settings/whitelist',
    describeRoute({
      description:
        '**This endpoint allows you to remove one or more IP addresses from your list of allowed addresses.**\n\nTo remove one or more IP addresses, pass this endpoint an array containing the ID(s) associated with the IP(s) you intend to remove. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.\n\nIt is possible to remove your own IP address, which will block access to your account. You will need to submit a [support ticket](https://sendgrid.com/docs/ui/account-and-settings/support/) if this happens. For this reason, it is important to double check that you are removing only the IPs you intend to remove when using this endpoint.',
      operationId: 'DELETE_access_settings-whitelist',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(v.partial(v.object({}))) } },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Remove one or more IPs from the allow list',
      tags: ['IP Access Management'],
    }),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            ids: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                'An array of the IDs of the IP address that you want to remove from your allow list.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ ids: [1, 2, 3] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access_settings/whitelist/:rule_id',
    describeRoute({
      description:
        '**This endpoint allows you to retreive a specific IP address that has been allowed to access your account.**\n\nYou must include the ID for the specific IP address you want to retrieve in your call. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a  list of currently allowed IPs" endpoint.',
      operationId: 'GET_access_settings-whitelist-rule_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: 1441824715,
                    id: 1,
                    ip: '192.168.1.1',
                    updated_at: 1441824715,
                  },
                },
              },
              schema: resolver(IpAccessResponseSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a specific allowed IP',
      tags: ['IP Access Management'],
    }),
    validator('param', v.object({ rule_id: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_settings/whitelist/:rule_id',
    describeRoute({
      description:
        '**This endpoint allows you to remove a specific IP address from your list of allowed addresses.**\n\nWhen removing a specific IP address from your list, you must include the ID in your call.  You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.',
      operationId: 'DELETE_access_settings-whitelist-rule_id',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(v.partial(v.object({}))) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove a specific IP from the allowed list',
      tags: ['IP Access Management'],
    }),
    validator('param', v.object({ rule_id: v.string() })),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
