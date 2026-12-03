import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        type: v.optional(CalendarHeatmapTypeSchema, 'Upload'),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/profile-image',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
