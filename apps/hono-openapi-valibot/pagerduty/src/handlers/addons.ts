import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddonReferenceSchema,
  AddonSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const addonsHandler = new Hono()
  .get(
    '/addons',
    describeRoute({
      tags: ['Add-ons'],
      operationId: 'listAddon',
      description:
        "List all of the Add-ons installed on your account.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.read`\n",
      summary: 'List installed Add-ons',
      responses: {
        '200': {
          description: 'A paginated array of installed Add-ons.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  PaginationSchema,
                  v.object({ addons: v.array(AddonReferenceSchema) }),
                ]),
              ),
              examples: {
                response: {
                  summary: 'Example Response',
                  value: {
                    addons: [
                      {
                        id: 'PKX7619',
                        type: 'full_page_addon_reference',
                        summary: 'Internal Status Page',
                        self: 'https://api.pagerduty.com/addons/PKX7619',
                        html_url: null,
                        name: 'Internal Status Page',
                        src: 'https://intranet.example.com/status',
                      },
                    ],
                    limit: 25,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      v.object({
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
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'include[]': v.optional(v.literal('services')),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        filter: v.optional(v.picklist(['full_page_addon', 'incident_show_addon'])),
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
    '/addons',
    describeRoute({
      tags: ['Add-ons'],
      operationId: 'createAddon',
      description:
        "Install an Add-on for your account.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that's available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      summary: 'Install an Add-on',
      responses: {
        '201': {
          description: 'The Add-on that was installed.',
          content: {
            'application/json': {
              schema: resolver(v.object({ addon: AddonReferenceSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    addon: {
                      id: 'PKX7619',
                      type: 'full_page_addon_reference',
                      summary: 'Internal Status Page',
                      self: 'https://api.pagerduty.com/addons/PKX7619',
                      html_url: null,
                      name: 'Internal Status Page',
                      src: 'https://intranet.example.com/status',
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
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    validator('json', v.object({ addon: AddonSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addons/:id',
    describeRoute({
      tags: ['Add-ons'],
      operationId: 'getAddon',
      description:
        "Get details about an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.read`\n",
      summary: 'Get an Add-on',
      responses: {
        '200': {
          description: 'The requested Add-on.',
          content: {
            'application/json': {
              schema: resolver(v.object({ addon: AddonSchema })),
              examples: {
                response: {
                  summary: 'Example Response',
                  value: {
                    addon: {
                      id: 'PKX7F81',
                      type: 'incident_show_addon',
                      name: 'Service Runbook',
                      src: 'https://intranet.example.com/runbook.html',
                      services: [
                        {
                          id: 'PIJ90N7',
                          type: 'service',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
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
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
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
    '/addons/:id',
    describeRoute({
      tags: ['Add-ons'],
      operationId: 'updateAddon',
      description:
        "Update an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that's available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      summary: 'Update an Add-on',
      responses: {
        '200': {
          description: 'The Add-on that was updated.',
          content: {
            'application/json': {
              schema: resolver(v.object({ addon: AddonSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    addon: {
                      id: 'PKX7F81',
                      type: 'incident_show_addon',
                      name: 'Service Runbook',
                      src: 'https://intranet.example.com/runbook.html',
                      services: [
                        {
                          id: 'PIJ90N7',
                          type: 'service',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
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
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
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
    validator('json', v.object({ addon: AddonSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addons/:id',
    describeRoute({
      tags: ['Add-ons'],
      operationId: 'deleteAddon',
      description:
        "Remove an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      summary: 'Delete an Add-on',
      responses: {
        '204': { description: 'The Add-on was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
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
