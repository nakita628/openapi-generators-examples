import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AchPrenotificationSchema,
  AchPrenotificationListSchema,
  CreateAnAchPrenotificationParametersSchema,
  ErrorSchema,
} from '../components'

export const achPrenotificationsHandler = new Hono()
  .get(
    '/ach_prenotifications',
    describeRoute({
      operationId: 'list_ach_prenotifications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchPrenotificationListSchema) } },
          description: 'ACH Prenotification List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List ACH Prenotifications',
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ach_prenotifications',
    describeRoute({
      operationId: 'create_an_ach_prenotification',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchPrenotificationSchema) } },
          description: 'ACH Prenotification',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an ACH Prenotification',
    }),
    validator('json', CreateAnAchPrenotificationParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ach_prenotifications/:ach_prenotification_id',
    describeRoute({
      operationId: 'retrieve_an_ach_prenotification',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchPrenotificationSchema) } },
          description: 'ACH Prenotification',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an ACH Prenotification',
    }),
    validator(
      'param',
      z.object({
        ach_prenotification_id: z
          .string()
          .meta({ description: 'The identifier of the ACH Prenotification to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
