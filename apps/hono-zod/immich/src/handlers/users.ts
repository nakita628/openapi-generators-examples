import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CalendarHeatmapTypeSchema,
  CreateProfileImageDtoSchema,
  LicenseKeyDtoSchema,
  OnboardingDtoSchema,
  UserPreferencesUpdateDtoSchema,
  UserUpdateMeDtoSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .put('/users/me', sValidator('json', UserUpdateMeDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/me/calendar-heatmap',
    sValidator(
      'query',
      z.object({
        from: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        to: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        type: CalendarHeatmapTypeSchema.default('Upload').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/me/license', (c) => { throw new Error('Not implemented') })
  .put('/users/me/license', sValidator('json', LicenseKeyDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/me/license', (c) => { throw new Error('Not implemented') })
  .get('/users/me/onboarding', (c) => { throw new Error('Not implemented') })
  .put('/users/me/onboarding', sValidator('json', OnboardingDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/me/onboarding', (c) => { throw new Error('Not implemented') })
  .get('/users/me/preferences', (c) => { throw new Error('Not implemented') })
  .put('/users/me/preferences', sValidator('json', UserPreferencesUpdateDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/users/profile-image', sValidator('form', CreateProfileImageDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users/profile-image', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/profile-image',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
