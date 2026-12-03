import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PrioritySchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const prioritiesHandler = new Hono().get(
  '/priorities',
  describeRoute({
    tags: ['Priorities'],
    operationId: 'listPriorities',
    description:
      'List existing priorities, in order (most to least severe).\n\nA priority is a label representing the importance and impact of an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#priorities)\n\nScoped OAuth requires: `priorities.read`\n',
    summary: 'List priorities',
    responses: {
      '200': {
        description: 'A paginated array of priorities.',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([PaginationSchema, v.object({ priorities: v.array(PrioritySchema) })]),
            ),
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  priorities: [
                    {
                      id: 'PSLWBL8',
                      type: 'priority',
                      summary: 'P1',
                      self: 'https://api.pagerduty.com/priorities/PSLWBL8',
                      name: 'P1',
                      description:
                        'Critical issue that warrants public notification and liaison with executive teams',
                    },
                    {
                      id: 'P53ZZH5',
                      type: 'priority',
                      summary: 'P2',
                      self: 'https://api.pagerduty.com/priorities/P53ZZH5',
                      name: 'P2',
                      description:
                        "Critical system issue actively impacting many customers' ability to use the product",
                    },
                    {
                      id: 'PGE9YCZ',
                      type: 'priority',
                      summary: 'P3',
                      self: 'https://api.pagerduty.com/priorities/PGE9YCZ',
                      name: 'P3',
                      description:
                        'Stability or minor customer-impacting issues that require immediate attention from service owners',
                    },
                    {
                      id: 'PVJPWYW',
                      type: 'priority',
                      summary: 'P4',
                      self: 'https://api.pagerduty.com/priorities/PVJPWYW',
                      name: 'P4',
                      description:
                        'Minor issues requiring action, but not affecting customer ability to use the product',
                    },
                    {
                      id: 'P81SUUT',
                      type: 'priority',
                      summary: 'P5',
                      self: 'https://api.pagerduty.com/priorities/P81SUUT',
                      name: 'P5',
                      description:
                        'Cosmetic issues or bugs, not affecting customer ability to use the product',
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
      '402': PaymentRequiredResponse,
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
