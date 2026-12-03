import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIErrorSchema, BrowserBotResponseSchema } from '../components'

export const browserBotHandler = new Hono().post(
  '/browser-bot',
  describeRoute({
    deprecated: false,
    description:
      'Browser bot can extract content, interact with keyboard and mouse events, and execute JavaScript on a website',
    operationId: 'BrowserBot',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BrowserBotResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Browser Bot',
    tags: ['WWW'],
  }),
  validator(
    'form',
    z.object({
      delay: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .meta({
          description:
            'Delay in seconds to wait before capturing any page data, executing selectors or JavaScript',
        })
        .exactOptional(),
      exec: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            "Execute JavaScript on the website. This parameter accepts JavaScript as either a string containing JavaScript or for sending multiple separate statements a JSON array or POST array can also be used. If a statement returns any value it will be returned in the 'exec-results' response. You can also use the following specially defined user interaction functions: <br> <br> <div> sleep(seconds); Just wait/sleep for the specified number of seconds. <br>click('selector'); Click on the first element matching the given selector. <br>focus('selector'); Focus on the first element matching the given selector. <br>keys('characters'); Send the specified keyboard characters. Use click() or focus() first to send keys to a specific element. <br>enter(); Send the Enter key. <br>tab(); Send the Tab key. <br> </div>",
        })
        .exactOptional(),
      'ignore-certificate-errors': z
        .stringbool()
        .default(false)
        .meta({ description: 'Ignore any TLS/SSL certificate errors and load the page anyway' })
        .exactOptional(),
      selector: z
        .string()
        .meta({
          description:
            'Extract content from the page DOM using this selector. Commonly known as a CSS selector, you can find a good reference <a href="https://www.w3schools.com/cssref/css_selectors.asp">here</a>',
        })
        .exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(30)
        .meta({
          description:
            'Timeout in seconds. Give up if still trying to load the page after this number of seconds',
        })
        .exactOptional(),
      url: z.string().meta({ description: 'The URL to load' }),
      'user-agent': z
        .string()
        .meta({ description: 'Override the browsers default user-agent string with this one' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
