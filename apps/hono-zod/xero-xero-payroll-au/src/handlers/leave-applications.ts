import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LeaveApplicationSchema } from '../components'

export const leaveApplicationsHandler = new Hono()
  .get(
    '/LeaveApplications',
    sValidator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', z.array(LeaveApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LeaveApplications/v2',
    sValidator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LeaveApplications/:LeaveApplicationID',
    sValidator(
      'param',
      z.object({
        LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID',
    sValidator(
      'param',
      z.object({
        LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', z.array(LeaveApplicationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID/approve',
    sValidator(
      'param',
      z.object({
        LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID/reject',
    sValidator(
      'param',
      z.object({
        LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
