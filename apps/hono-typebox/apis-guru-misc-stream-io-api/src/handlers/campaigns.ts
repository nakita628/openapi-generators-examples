import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  CreateCampaignRequestSchema,
  ScheduleCampaignRequestSchema,
  TestCampaignRequestSchema,
  UpdateCampaignRequestSchema,
} from '../components'

export const campaignsHandler = new Hono()
  .get('/campaigns', (c) => { throw new Error('Not implemented') })
  .post('/campaigns', tbValidator('json', CreateCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/campaigns/:id', tbValidator('json', UpdateCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/campaigns/:id', (c) => { throw new Error('Not implemented') })
  .patch('/campaigns/:id/resume', (c) => { throw new Error('Not implemented') })
  .patch('/campaigns/:id/schedule', tbValidator('json', ScheduleCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/campaigns/:id/stop', (c) => { throw new Error('Not implemented') })
  .post('/campaigns/:id/test', tbValidator('json', TestCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
