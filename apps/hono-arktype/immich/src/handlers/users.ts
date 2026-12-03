import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': CalendarHeatmapTypeSchema,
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
      type({
        id: type('string.uuid').and(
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
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
