import { Elysia, t } from 'elysia'
import { RobotsTxtModel } from './model'

export const robotsTxt = new Elysia().get('/robots.txt', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns some robots.txt rules.',
    operationId: 'getRobots.txt',
  },
})
