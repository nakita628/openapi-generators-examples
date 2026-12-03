import { Elysia, t } from 'elysia'
import { IconPngModel } from './model'

export const iconPng = new Elysia().get('/icon.png', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Static Files'],
    summary: 'Chromecast Icon',
    description:
      "**Update:** This no longer exists. It's not useful, anyway.\n\nA redirect to `http://www.gstatic.com/eureka/images/eureka_device.png`",
    operationId: 'ChromecastIcon',
  },
})
