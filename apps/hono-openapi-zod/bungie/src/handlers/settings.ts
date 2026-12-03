import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { CommonModelsCoreSettingsConfigurationResponse } from '../components'

export const settingsHandler = new Hono().get(
  '/Settings/',
  describeRoute({
    tags: [''],
    description: 'Get the common settings used by the Bungie.Net environment.',
    operationId: '.GetCommonSettings',
    responses: { '200': CommonModelsCoreSettingsConfigurationResponse },
    deprecated: false,
  }),
  (c) => { throw new Error('Not implemented') },
)
