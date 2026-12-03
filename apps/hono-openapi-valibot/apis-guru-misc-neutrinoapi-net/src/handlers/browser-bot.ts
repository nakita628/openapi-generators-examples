import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      delay: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '3',
        ),
        v.description(
          'Delay in seconds to wait before capturing any page data, executing selectors or JavaScript',
        ),
        v.metadata({ default: 3 }),
      ),
      exec: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            "Execute JavaScript on the website. This parameter accepts JavaScript as either a string containing JavaScript or for sending multiple separate statements a JSON array or POST array can also be used. If a statement returns any value it will be returned in the 'exec-results' response. You can also use the following specially defined user interaction functions: <br> <br> <div> sleep(seconds); Just wait/sleep for the specified number of seconds. <br>click('selector'); Click on the first element matching the given selector. <br>focus('selector'); Focus on the first element matching the given selector. <br>keys('characters'); Send the specified keyboard characters. Use click() or focus() first to send keys to a specific element. <br>enter(); Send the Enter key. <br>tab(); Send the Tab key. <br> </div>",
          ),
        ),
      ),
      'ignore-certificate-errors': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description('Ignore any TLS/SSL certificate errors and load the page anyway'),
      ),
      selector: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Extract content from the page DOM using this selector. Commonly known as a CSS selector, you can find a good reference <a href="https://www.w3schools.com/cssref/css_selectors.asp">here</a>',
          ),
        ),
      ),
      timeout: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '30',
        ),
        v.description(
          'Timeout in seconds. Give up if still trying to load the page after this number of seconds',
        ),
        v.metadata({ default: 30 }),
      ),
      url: v.pipe(v.string(), v.description('The URL to load')),
      'user-agent': v.optional(
        v.pipe(
          v.string(),
          v.description('Override the browsers default user-agent string with this one'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
