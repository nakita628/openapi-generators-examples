import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginatedTrackerListSchema,
  PatchedTrackerSchema,
  TaskStateEnumSchema,
  TrackerSchema,
} from '../components'

export const trackersHandler = new Hono()
  .get(
    '/trackers/',
    describeRoute({
      operationId: 'trackers_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedTrackerListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedTrackerListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['trackers'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/trackers/',
    describeRoute({
      operationId: 'trackers_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TrackerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TrackerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['trackers'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TrackerSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        active_states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskStateEnumSchema),
          )
          .exactOptional(),
        active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        autozoom: z.stringbool().exactOptional(),
        created_by: z.url().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        max_zoom_level: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable(),
          )
          .exactOptional(),
        queued_states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskStateEnumSchema),
          )
          .exactOptional(),
        reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reviews_allowed: z.stringbool().exactOptional(),
        show_call_action: z.stringbool().exactOptional(),
        show_destination: z.stringbool().exactOptional(),
        show_driver_info: z.stringbool().exactOptional(),
        show_eta: z.stringbool().exactOptional(),
        show_logo: z.stringbool().exactOptional(),
        show_path: z.stringbool().exactOptional(),
        show_predicted_delivery: z.stringbool().exactOptional(),
        show_sms_action: z.stringbool().exactOptional(),
        tasks: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.url()),
        ),
        tracking_page_url: z.url().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trackers/:id/',
    describeRoute({
      operationId: 'trackers_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TrackerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TrackerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['trackers'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/trackers/:id/',
    describeRoute({
      operationId: 'trackers_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TrackerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TrackerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['trackers'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TrackerSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        active_states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskStateEnumSchema),
          )
          .exactOptional(),
        active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        autozoom: z.stringbool().exactOptional(),
        created_by: z.url().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        max_zoom_level: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable(),
          )
          .exactOptional(),
        queued_states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskStateEnumSchema),
          )
          .exactOptional(),
        reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        reviews_allowed: z.stringbool().exactOptional(),
        show_call_action: z.stringbool().exactOptional(),
        show_destination: z.stringbool().exactOptional(),
        show_driver_info: z.stringbool().exactOptional(),
        show_eta: z.stringbool().exactOptional(),
        show_logo: z.stringbool().exactOptional(),
        show_path: z.stringbool().exactOptional(),
        show_predicted_delivery: z.stringbool().exactOptional(),
        show_sms_action: z.stringbool().exactOptional(),
        tasks: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.url()),
        ),
        tracking_page_url: z.url().meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/trackers/:id/',
    describeRoute({
      operationId: 'trackers_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TrackerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TrackerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['trackers'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedTrackerSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        active_from: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        active_states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskStateEnumSchema),
          )
          .exactOptional(),
        active_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        autozoom: z.stringbool().exactOptional(),
        created_by: z.url().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        max_zoom_level: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable(),
          )
          .exactOptional(),
        queued_states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskStateEnumSchema),
          )
          .exactOptional(),
        reviewed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        reviews_allowed: z.stringbool().exactOptional(),
        show_call_action: z.stringbool().exactOptional(),
        show_destination: z.stringbool().exactOptional(),
        show_driver_info: z.stringbool().exactOptional(),
        show_eta: z.stringbool().exactOptional(),
        show_logo: z.stringbool().exactOptional(),
        show_path: z.stringbool().exactOptional(),
        show_predicted_delivery: z.stringbool().exactOptional(),
        show_sms_action: z.stringbool().exactOptional(),
        tasks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .exactOptional(),
        tracking_page_url: z.url().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trackers/:id/public/',
    describeRoute({
      operationId: 'trackers_public_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TrackerSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TrackerSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['trackers'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
