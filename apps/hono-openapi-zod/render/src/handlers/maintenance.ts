import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    describeRoute({
      tags: ['Maintenance'],
      summary: 'List maintenance runs',
      description: 'List scheduled and/or recent maintenance runs for specified resources.\n',
      operationId: 'list-maintenance',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      z.object({
        resourceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .meta({
                  description:
                    'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
                }),
            ),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'scheduled',
                'in_progress',
                'user_fix_required',
                'cancelled',
                'succeeded',
                'failed',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maintenance/:maintenanceRunID',
    describeRoute({
      tags: ['Maintenance'],
      summary: 'Retrieve maintenance run',
      description: 'Retrieve the maintenance run with the provided ID.',
      operationId: 'retrieve-maintenance',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
                  type: z.string(),
                  scheduledAt: z.iso.datetime({ offset: true }),
                  pendingMaintenanceBy: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'If present, the maintenance run cannot be scheduled for later than this date-time.',
                    })
                    .exactOptional(),
                  state: z.lazy(() => Paths1maintenanceGetParameters2SchemaItems),
                  resourceId: z.lazy(() => Paths1maintenanceGetParameters0SchemaItems),
                }),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        maintenanceRunID: z
          .string()
          .regex(/^mrn-[0-9a-z]{20}$/)
          .meta({ examples: ['mrn-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/maintenance/:maintenanceRunID',
    describeRoute({
      tags: ['Maintenance'],
      summary: 'Update maintenance run',
      description:
        "Update the maintenance run with the provided ID.\n\nUpdates from this endpoint are asynchronous. To check your update's status, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n",
      operationId: 'update-maintenance',
      responses: {
        '202': { description: 'Maintenance run updated' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      z.object({
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/maintenance/:maintenanceRunID/trigger',
    describeRoute({
      tags: ['Maintenance'],
      summary: 'Trigger maintenance run',
      description:
        "Trigger the scheduled maintenance run with the provided ID.\n\nTriggering maintenance is asynchronous. To check whether maintenance has started, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n\nAs maintenance progresses, the run's `state` will change from `scheduled` to other values, such as `in_progress` and `succeeded`.\n",
      operationId: 'trigger-maintenance',
      responses: {
        '202': { description: 'Maintenance run triggered' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
