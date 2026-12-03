import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const iconPngHandler = new Hono().get(
  '/icon.png',
  describeRoute({
    deprecated: false,
    description:
      "**Update:** This no longer exists. It's not useful, anyway.\n\nA redirect to `http://www.gstatic.com/eureka/images/eureka_device.png`",
    operationId: 'ChromecastIcon',
    responses: { '200': { description: '', headers: {} } },
    summary: 'Chromecast Icon',
    tags: ['Static Files'],
  }),
  (c) => { throw new Error('Not implemented') },
)
