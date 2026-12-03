import { Hono } from 'hono'
import { getScheduleTemplateHandler, getScheduleTemplateScheduleTemplateIdHandler } from '../routes'

export const scheduleTemplateHandler = new Hono()
  .get(
    '/schedule_template',
    getScheduleTemplateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedule_template/:schedule_template_id',
    getScheduleTemplateScheduleTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
