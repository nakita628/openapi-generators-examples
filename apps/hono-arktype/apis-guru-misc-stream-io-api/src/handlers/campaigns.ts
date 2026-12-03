import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  CreateCampaignRequestSchema,
  ScheduleCampaignRequestSchema,
  TestCampaignRequestSchema,
  UpdateCampaignRequestSchema,
} from '../components'

export const campaignsHandler = new Hono()
  .get('/campaigns', (c) => { throw new Error('Not implemented') })
  .post('/campaigns', sValidator('json', CreateCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/campaigns/:id', sValidator('json', UpdateCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/campaigns/:id', (c) => { throw new Error('Not implemented') })
  .patch('/campaigns/:id/resume', (c) => { throw new Error('Not implemented') })
  .patch('/campaigns/:id/schedule', sValidator('json', ScheduleCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/campaigns/:id/stop', (c) => { throw new Error('Not implemented') })
  .post('/campaigns/:id/test', sValidator('json', TestCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
