import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateCampaignRequestSchema,
  ScheduleCampaignRequestSchema,
  TestCampaignRequestSchema,
  UpdateCampaignRequestSchema,
} from '../components'

export const campaignsHandler = new Hono()
  .get('/campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/campaigns',
    sValidator('json', Schema.toStandardSchemaV1(CreateCampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/campaigns/:id',
    sValidator('json', Schema.toStandardSchemaV1(UpdateCampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/campaigns/:id', (c) => { throw new Error('Not implemented') })
  .patch('/campaigns/:id/resume', (c) => { throw new Error('Not implemented') })
  .patch(
    '/campaigns/:id/schedule',
    sValidator('json', Schema.toStandardSchemaV1(ScheduleCampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/campaigns/:id/stop', (c) => { throw new Error('Not implemented') })
  .post(
    '/campaigns/:id/test',
    sValidator('json', Schema.toStandardSchemaV1(TestCampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
