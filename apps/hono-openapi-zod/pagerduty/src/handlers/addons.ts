import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  PaginationSchema,
                  z.object({ addons: z.array(AddonReferenceSchema) }),
                ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'include[]': z.literal('services').exactOptional(),
        'service_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        filter: z.enum(['full_page_addon', 'incident_show_addon']).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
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
              schema: resolver(z.object({ addon: AddonReferenceSchema })),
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
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator('json', z.object({ addon: AddonSchema })),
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
              schema: resolver(z.object({ addon: AddonSchema })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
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
              schema: resolver(z.object({ addon: AddonSchema })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator('json', z.object({ addon: AddonSchema })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
