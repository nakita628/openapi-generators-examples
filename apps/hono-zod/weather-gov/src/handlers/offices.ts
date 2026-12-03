import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  NWSForecastOfficeIdSchema,
  NWSNationalHQIdSchema,
  NWSRegionalHQIdSchema,
} from '../components'

export const officesHandler = new Hono()
  .get(
    '/offices/:officeId',
    sValidator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing',
    sValidator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/latest',
    sValidator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/briefing/download/:briefingId',
    sValidator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
        briefingId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines/:headlineId',
    sValidator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
        headlineId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/headlines',
    sValidator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories',
    sValidator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offices/:officeId/weatherstories/download/:imageId',
    sValidator(
      'param',
      z.object({
        officeId: z.union([
          NWSForecastOfficeIdSchema,
          NWSRegionalHQIdSchema,
          NWSNationalHQIdSchema,
        ]),
        imageId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
