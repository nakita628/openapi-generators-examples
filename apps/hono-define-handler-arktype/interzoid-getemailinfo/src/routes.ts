import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGetemailinfoHandler = defineHandler({
  query: { '~standard': type({ license: 'string', email: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Code?': 'string',
      'Credits?': 'string',
      'Email?': 'string',
      'Geolocation?': 'string',
      'Info?': 'string',
      'IsDisposable?': 'string',
      'IsEducational?': 'string',
      'IsGeneric?': 'string',
      'IsGovernment?': 'string',
      'IsOrganizational?': 'string',
      'IsVulgar?': 'string',
      'Response?': 'string',
    })['~standard'],
  },
})
