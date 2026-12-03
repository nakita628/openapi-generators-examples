import { t, type UnwrapSchema } from 'elysia'

export const BrowserBotModel = {
  BrowserBotBody: t.Object({
    delay: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Delay in seconds to wait before capturing any page data, executing selectors or JavaScript',
        default: 3,
      }),
    ),
    exec: t.Optional(
      t.ArrayQuery(t.String(), {
        description:
          "Execute JavaScript on the website. This parameter accepts JavaScript as either a string containing JavaScript or for sending multiple separate statements a JSON array or POST array can also be used. If a statement returns any value it will be returned in the 'exec-results' response. You can also use the following specially defined user interaction functions: <br> <br> <div> sleep(seconds); Just wait/sleep for the specified number of seconds. <br>click('selector'); Click on the first element matching the given selector. <br>focus('selector'); Focus on the first element matching the given selector. <br>keys('characters'); Send the specified keyboard characters. Use click() or focus() first to send keys to a specific element. <br>enter(); Send the Enter key. <br>tab(); Send the Tab key. <br> </div>",
        default: '[]',
      }),
    ),
    'ignore-certificate-errors': t.Optional(
      t.BooleanString({
        description: 'Ignore any TLS/SSL certificate errors and load the page anyway',
        default: false,
      }),
    ),
    selector: t.Optional(
      t.String({
        description:
          'Extract content from the page DOM using this selector. Commonly known as a CSS selector, you can find a good reference <a href="https://www.w3schools.com/cssref/css_selectors.asp">here</a>',
      }),
    ),
    timeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Timeout in seconds. Give up if still trying to load the page after this number of seconds',
        default: 30,
      }),
    ),
    url: t.String({ description: 'The URL to load' }),
    'user-agent': t.Optional(
      t.String({ description: 'Override the browsers default user-agent string with this one' }),
    ),
  }),
} as const

export type BrowserBotModel = {
  [k in keyof typeof BrowserBotModel]: UnwrapSchema<(typeof BrowserBotModel)[k]>
}
