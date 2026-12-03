import { Elysia } from 'elysia'
import { TutorialModel } from './model'

export const tutorial = new Elysia().get('/tutorial', () => { throw new Error('Not implemented') }, {
  detail: {
    tags: ['Tutorial\\Essentials'],
    summary: 'Get started with the Vimeo API',
    description:
      'This method, in conjunction with our [Getting Started](https://developer.vimeo.com/api/guides/start) guide, can\nhelp you learn how to use the Vimeo API.',
    operationId: 'developer_tutorial',
  },
})
