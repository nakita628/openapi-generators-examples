import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const PaginatorSchema = type({
  'nextPageSelector?': 'string',
  'pageNum?': 'number.integer',
}).describe(
  "Specify _Next link_ paginator on pages containing a link pointing to the next page. The next page link is extracted from a document by querying href attribute of a given element's CSS selector.",
)

export type Paginator = typeof PaginatorSchema.infer

export const ActionSchema = scope({
  ActionSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            {
                              'ignoreIfNotPresent?': 'boolean',
                              'selector?': ['string', '@', 'Must be a valid CSS Selector'],
                              'value?': ['string', '@', 'The value to input.'],
                            },
                            '@',
                            'Sets the value of an input field as if you had typed it in. You can also set the value of combo boxes, checkboxes, etc., using this action. In these cases, the value must be the value of the selected option, not visible text.',
                          ],
                          '|',
                          [
                            {
                              'ignoreIfNotPresent?': 'boolean',
                              'selector?': ['string', '@', 'Must be a valid CSS Selector'],
                              'value?': [
                                'string',
                                '@',
                                'Sequence of keys to send. Keys can include keystrokes such as ALT+A, ENTER, BACKSPACE, etc.',
                              ],
                            },
                            '@',
                            "The Send Keys action simulates real user input of key by key into a given string. It mimics real user behavior, such as the inability to type into invisible or read-only DOM elements. This action is useful for cases where explicit keystroke events are required, like auto-completing combo boxes. Unlike a similar 'input' action, which forces a specified value directly into an input selector, this action does not overwrite existing content.",
                          ],
                        ],
                        '|',
                        [
                          {
                            'ignoreIfNotPresent?': [
                              'boolean',
                              '@',
                              'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
                            ],
                            'selector?': ['string', '@', 'Must be a valid CSS Selector'],
                            'skipLastIteration?': [
                              'boolean',
                              '@',
                              'It is only used for click action inside a loop only. Skips the last iteration.',
                            ],
                          },
                          '@',
                          'Clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
                        ],
                      ],
                      '|',
                      [
                        {
                          'ignoreIfNotPresent?': [
                            'boolean',
                            '@',
                            'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
                          ],
                          'selector?': ['string', '@', 'Must be a valid CSS Selector'],
                          'skipLastIteration?': [
                            'boolean',
                            '@',
                            'It is only used for click action inside a loop only. Skips the last iteration.',
                          ],
                        },
                        '@',
                        'Double clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
                      ],
                    ],
                    '|',
                    [
                      {
                        'ignoreIfNotPresent?': [
                          'boolean',
                          '@',
                          'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
                        ],
                        'selector?': [
                          'string',
                          '@',
                          'Must be a valid CSS Selector for the target element.',
                        ],
                        'skipLastIteration?': [
                          'boolean',
                          '@',
                          'It is only used for click action inside a loop only. Skips the last iteration.',
                        ],
                      },
                      '@',
                      'Click on an element with the specified CSS Selector. JS Click internally invokes a script (Javascript) that clicks the element.',
                    ],
                  ],
                  '|',
                  [
                    {
                      'selector?': [
                        'string',
                        '@',
                        'Must be an any valid CSS Selector inside the parent form to submit.',
                      ],
                    },
                    '@',
                    'Submit the specified form. This action is useful for forms without explicit submit buttons, such as single-input Search forms.',
                  ],
                ],
                '|',
                [
                  {
                    'selector?': [
                      'string',
                      '@',
                      'Must be a valid CSS Selector for the target element.',
                    ],
                  },
                  '@',
                  'Wait for the target element to become visible on the page.',
                ],
              ],
              '|',
              [
                {
                  'selector?': [
                    'string',
                    '@',
                    'Must be a valid CSS Selector for the target element.',
                  ],
                },
                '@',
                'Wait for the target element to become invisible on the page.',
              ],
            ],
            '|',
            [
              { 'waitDelay?': ['string', '@', 'Wait time (in milliseconds).'] },
              '@',
              'Wait for the specified amount of time.',
            ],
          ],
          '|',
          [
            { 'script?': ['string', '@', 'The JavaScript snippet to run'] },
            '@',
            "Executes the Javascript passes as 'script' parameter",
          ],
        ],
        '|',
        [
          {
            'actions?': [
              'ActionSchema[]',
              '@',
              'list of actions combined in the loop are executed step-by-step',
            ],
            'times?': [
              'number',
              '@',
              "the number of times to execute the wrapped actions within the 'loop .. times' construction.",
            ],
          },
          '@',
          'Loop action combines a set of actions and executes it as many times as specified in the "times" parameter.',
        ],
      ],
      '|',
      [
        {
          'skipLastIteration?': [
            'boolean',
            '@',
            'It is only used for loop actions only. Skips the last iteration.',
          ],
        },
        '@',
        'Sometimes it is necessary to retrieve the HTML content of a web page multiple times in a single request. This action is for that.',
      ],
    ],
    '|',
    [
      {
        'scrollByPixels?': [
          'number',
          '@',
          "Scrolls a web page by the number of pixels specified by 'scrollByPixels' parameter.",
        ],
        'scrollingElementSelector?': [
          'string',
          '@',
          'Optionally specify here a valid CSS Selector of scrolling element.',
        ],
        'selector?': [
          'string',
          '@',
          "Some websites require clicking 'More' button while scrolling a page. Put here 'More' button valid CSS Selector.",
        ],
        'times?': ['number.integer', '@', 'The number of times to scroll down a web page.'],
      },
      '@',
      "Scroll a page down to load more content, simulating user interaction with infinite scrolled pages. Or specify the element's CSS Selector to click for loading more content.",
    ],
  ],
}).export().ActionSchema

export type Action = typeof ActionSchema.infer

export const InitialCookieSchema = type({
  'domain?': 'string',
  'expirationDate?': 'number',
  'hostOnly?': 'boolean',
  'httpOnly?': 'boolean',
  'id?': 'number',
  'name?': 'string',
  'path?': 'string',
  'sameSite?': "'unspecified' | 'strict' | 'lax' | 'no_restriction'",
  'secure?': 'boolean',
  'session?': 'boolean',
  'storeID?': 'string',
  'value?': 'string',
}).describe(
  'InitialCookie structure keep cookies that optionally can be passed to the new fetcher crawl a website that requires a login. Generate Cookies array with EditThisCookie chrome extension.',
)

export type InitialCookie = typeof InitialCookieSchema.infer

export const FetchrequestSchema = type({
  'actions?': type(ActionSchema)
    .array()
    .describe(
      'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages. _(Chrome fetcher type only)_',
    ),
  'ignoreHTTPStatusErrCodes?': type('boolean').describe(
    'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
  ),
  'initialCookies?': type(InitialCookieSchema)
    .array()
    .describe(
      'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
    ),
  'output?': type("'buffer' | 'file'").describe(
    'If set to _file_, the content of downloaded HTML is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, downloaded content is returned in the response body.',
  ),
  'proxy?': type('string').describe(
    'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
  ),
  type: type("'base' | 'chrome'").describe(
    'If set to `base`, the Base fetcher is used for downloading web page content. Use `chrome` for fetching content with a Headless chrome browser. If omitted `base` fetcher is used by default.',
  ),
  url: type('string').describe('Specify URL to download.'),
  'waitDelay?': type('number').describe(
    'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load. _(Chrome fetcher type only)_',
  ),
})

export type Fetchrequest = typeof FetchrequestSchema.infer

export const FieldSchema = scope({
  PaginatorSchema: PaginatorSchema,
  FetchrequestSchema: FetchrequestSchema,
  ParserequestSchema: {
    'commonParent?': [
      'string',
      '@',
      'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
    ],
    fields: [
      'FieldSchema[]',
      '@',
      'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
    ],
    format: [
      "'csv' | 'json' | 'jsonl' | 'excel' | 'xml'",
      '@',
      'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
    ],
    name: ['string', '@', 'Collection name.'],
    'paginator?': 'PaginatorSchema',
    'path?': [
      'boolean',
      '@',
      'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
    ],
    'request?': 'FetchrequestSchema',
    proxy: 'unknown',
    type: 'unknown',
    url: 'unknown',
  },
  FieldSchema: {
    attrs: [
      ["'text' | 'href' | 'src' | 'alt'", '[]'],
      '@',
      'A set of attributes to extract from a Field. Find more information about attributes',
    ],
    'details?': [
      'ParserequestSchema',
      '@',
      'Details themself represent independent Parse request that extracts data from linked pages.',
    ],
    'filters?': [
      [
        [
          {
            'name?': "'trim' | 'normal' | 'uppercase' | 'lowercase' | 'capitalize' | 'concatinate'",
          },
          '|',
          { 'name?': 'string', 'param?': 'string' },
        ],
        '[]',
      ],
      '@',
      'Filters are used to pre-processing of text data when extracting.',
    ],
    name: ['string', '@', 'Field name is used to aggregate results.'],
    selector: [
      'string',
      '@',
      'Selector represents a CSS selector for data extraction within the given block.',
    ],
    type: ['0 | 1 | 2', '@', 'Selector type. ( 0 - image, 1 - text, 2 - link)'],
  },
}).export().FieldSchema

export type Field = typeof FieldSchema.infer

export const ParserequestSchema = scope({
  PaginatorSchema: PaginatorSchema,
  FetchrequestSchema: FetchrequestSchema,
  ParserequestSchema: {
    'commonParent?': [
      'string',
      '@',
      'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
    ],
    fields: [
      'FieldSchema[]',
      '@',
      'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
    ],
    format: [
      "'csv' | 'json' | 'jsonl' | 'excel' | 'xml'",
      '@',
      'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
    ],
    name: ['string', '@', 'Collection name.'],
    'paginator?': 'PaginatorSchema',
    'path?': [
      'boolean',
      '@',
      'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
    ],
    'request?': 'FetchrequestSchema',
    proxy: 'unknown',
    type: 'unknown',
    url: 'unknown',
  },
  FieldSchema: {
    attrs: [
      ["'text' | 'href' | 'src' | 'alt'", '[]'],
      '@',
      'A set of attributes to extract from a Field. Find more information about attributes',
    ],
    'details?': [
      'ParserequestSchema',
      '@',
      'Details themself represent independent Parse request that extracts data from linked pages.',
    ],
    'filters?': [
      [
        [
          {
            'name?': "'trim' | 'normal' | 'uppercase' | 'lowercase' | 'capitalize' | 'concatinate'",
          },
          '|',
          { 'name?': 'string', 'param?': 'string' },
        ],
        '[]',
      ],
      '@',
      'Filters are used to pre-processing of text data when extracting.',
    ],
    name: ['string', '@', 'Field name is used to aggregate results.'],
    selector: [
      'string',
      '@',
      'Selector represents a CSS selector for data extraction within the given block.',
    ],
    type: ['0 | 1 | 2', '@', 'Selector type. ( 0 - image, 1 - text, 2 - link)'],
  },
}).export().ParserequestSchema

export type Parserequest = typeof ParserequestSchema.infer

export const SerprequestSchema = type({
  'fields?': type(FieldSchema)
    .array()
    .describe(
      'Specify CSS selectors (patterns) used to gather data from Search Engine Result Pages.\n\nReady-to-use payloads for collecting search results from the most popular Search Engines are available. These payloads are customizable, though.\n',
    ),
  format: type("'csv' | 'json' | 'jsonl' | 'excel' | 'xml'").describe(
    'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
  ),
  name: type('string').describe('Collection name.'),
  'pageNum?': type('number.integer').describe('Specify number of pages to crawl.'),
  proxy: type('string').describe(
    'Always specify proxy for sending SERP requests. Add choosen [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
  ),
  type: type('string').describe(
    'For SERP requests you should _always_ use `chrome` type to fetch content with a Headless chrome browser',
  ),
  url: type('string').describe(
    'url holds the link to a Search Engine to use, and other optional parameters like languages or country.',
  ),
})

export type Serprequest = typeof SerprequestSchema.infer

export const Url2pdfrequestSchema = type({
  'actions?': type(ActionSchema)
    .array()
    .describe(
      'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
    ),
  'ignoreHTTPStatusErrCodes?': type('boolean').describe(
    'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
  ),
  'initialCookies?': type(InitialCookieSchema)
    .array()
    .describe(
      'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
    ),
  'landscape?': type('boolean').describe(
    'Paper orientation. Parameter landscape = false means portrait orientation. Set landscape to true for landscape page oriantation.',
  ),
  'marginBottom?': type('number').describe('Bottom Margin of the PDF (in inches)'),
  'marginLeft?': type('number').describe('Left Margin of the PDF (in inches)'),
  'marginRight?': type('number').describe('Right Margin of the PDF (in inches)'),
  'marginTop?': type('number').describe('Top Margin of the PDF (in inches)'),
  'output?': type("'buffer' | 'file'").describe(
    'If set to _file_, the resulted PDF is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, PDF content is returned in the response body.',
  ),
  'pageRanges?': type('string').describe(
    'Specify page ranges to convert. Defaults to the empty value, which means convert all pages.',
  ),
  'paperSize?': type("'A3' | 'A4' | 'A5' | 'A6' | 'Letter' | 'Legal' | 'Tabloid'").describe(
    'Page size parameter consists of the most popular page formats.',
  ),
  'printBackground?': type('boolean').describe('Print background graphics in the PDF.'),
  'printHeaderFooter?': type('boolean').describe(
    'printHeaderFooter  parameter consists of the date, name of the web page, the page URL, and how many pages the document you are printing.',
  ),
  'proxy?': type('string').describe(
    'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
  ),
  'scale?': type('number').describe(
    'By default, PDF document content is generated according to dimensions of the original web page content. Using the `scale` parameter, you can specify a custom zoom factor from 0.1 to 5.0 of the webpage rendering.',
  ),
  url: type('string').describe(
    'The full URL address (including HTTP/HTTPS) of a web page that you want to save as PDF',
  ),
  'waitDelay?': type('number').describe(
    'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
  ),
})

export type Url2pdfrequest = typeof Url2pdfrequestSchema.infer

export const Url2screenshotrequestSchema = type({
  'actions?': type(ActionSchema)
    .array()
    .describe(
      'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
    ),
  'clipSelector?': type('string').describe(
    'Captures a screenshot of specified CSS element on a web page.',
  ),
  'format?': type("'png' | 'jpeg'").describe('Sets the Format of output image'),
  'fullPage?': type('boolean').describe(
    'takes a screenshot of a full web page. It ignores offsetX, offsety, width and height argument values.',
  ),
  'height?': type('number.integer').describe(
    'Rectangle height in device independent pixels (dip).',
  ),
  'ignoreHTTPStatusErrCodes?': type('boolean').describe(
    'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
  ),
  'initialCookies?': type(InitialCookieSchema)
    .array()
    .describe(
      'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
    ),
  'offsetx?': type('number.integer').describe('X offset in device independent pixels (dip).'),
  'offsety?': type('number.integer').describe('Y offset in device independent pixels (dip).'),
  'output?': type("'buffer' | 'file'").describe(
    'If set to _file_, the resulted screenshot is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, web site screenshot is returned in the response body.',
  ),
  'printBackground?': type('boolean').describe('Print background graphics in the PDF.'),
  'proxy?': type('string').describe(
    'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
  ),
  'quality?': type('number.integer').describe(
    'Sets the Quality of output image. Compression quality from range [0..100] (jpeg only).',
  ),
  'scale?': type('number').describe('Image scale factor. range [0.1 .. 3]'),
  url: type('string').describe(
    'The full URL address (including HTTP/HTTPS) of a web page that you want to capture',
  ),
  'waitDelay?': type('number').describe(
    'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
  ),
  'width?': type('number.integer').describe('Rectangle width in device independent pixels (dip).'),
})

export type Url2screenshotrequest = typeof Url2screenshotrequestSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BadRequestResponse = {
  content: {
    'text/plain; charset=utf-8': {
      examples: {
        invalidURL: { summary: 'Invalid request URL', value: 'Invalid request URL' },
        noFields: { summary: 'No fields to scrape', value: 'No fields to scrape' },
      },
    },
  },
  description: 'Bad Request. Invalid payload specified.',
}
export const InternalServerErrorResponse = {
  content: {
    'text/plain; charset=utf-8': {
      examples: {
        fetchFailed: { summary: 'Process fetch failed.', value: 'Process fetch failed.' },
        singleProcessFailed: {
          summary: 'Create single process failed',
          value: 'Create single process failed',
        },
      },
    },
  },
  description:
    "Internal Server Error is a very general HTTP status code that means something has gone wrong on the web site's server.",
}
export const NotFoundResponse = {
  content: { 'text/plain; charset=utf-8': { example: '404. Not found' } },
  description: 'The specified resource was not found',
}
export const UnauthorizedResponse = {
  content: {
    'text/plain; charset=utf-8': {
      examples: {
        No_api: { summary: 'No API Key provided', value: 'No API Key provided' },
        invalid: { summary: 'Invalid API key', value: 'Invalid API key' },
      },
    },
  },
  description: 'Unauthorized. `api_key` parameter is missed or incorrect',
}

export const postConvertUrlPdfHandler = defineHandler({
  json: { '~standard': Url2pdfrequestSchema['~standard'] },
})

export const postConvertUrlScreenshotHandler = defineHandler({
  json: { '~standard': Url2screenshotrequestSchema['~standard'] },
})

export const postFetchHandler = defineHandler({
  json: { '~standard': FetchrequestSchema['~standard'] },
})

export const postParseHandler = defineHandler({
  json: { '~standard': ParserequestSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postSerpHandler = defineHandler({
  json: { '~standard': SerprequestSchema['~standard'] },
  response: { '~standard': type({})['~standard'] },
})
