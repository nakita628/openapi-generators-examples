import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const PaginatorSchema = Schema.Struct({
  nextPageSelector: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['.page-link'] }),
  ),
  pageNum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
}).annotate({
  description:
    "Specify _Next link_ paginator on pages containing a link pointing to the next page. The next page link is extracted from a document by querying href attribute of a given element's CSS selector.",
})

export type Paginator = Schema.Schema.Type<typeof PaginatorSchema>

type ActionType =
  | { ignoreIfNotPresent?: boolean; selector?: string; value?: string }
  | { ignoreIfNotPresent?: boolean; selector?: string; value?: string }
  | { ignoreIfNotPresent?: boolean; selector?: string; skipLastIteration?: boolean }
  | { ignoreIfNotPresent?: boolean; selector?: string; skipLastIteration?: boolean }
  | { ignoreIfNotPresent?: boolean; selector?: string; skipLastIteration?: boolean }
  | { selector?: string }
  | { selector?: string }
  | { selector?: string }
  | { waitDelay?: string }
  | { script?: string }
  | { actions?: readonly ActionType[]; times?: number }
  | { skipLastIteration?: boolean }
  | {
      scrollByPixels?: number
      scrollingElementSelector?: string
      selector?: string
      times?: number
    }

export const ActionSchema: Schema.Codec<ActionType, unknown> = Schema.Union([
  Schema.Struct({
    ignoreIfNotPresent: Schema.optionalKey(
      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
    ),
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Must be a valid CSS Selector',
        jsonSchemaExamples: ['#search-form-editbox'],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value to input.',
        jsonSchemaExamples: ['web scraper'],
      }),
    ),
  }).annotate({
    description:
      'Sets the value of an input field as if you had typed it in. You can also set the value of combo boxes, checkboxes, etc., using this action. In these cases, the value must be the value of the selected option, not visible text.',
  }),
  Schema.Struct({
    ignoreIfNotPresent: Schema.optionalKey(
      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
    ),
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Must be a valid CSS Selector',
        jsonSchemaExamples: ['#search-form-editbox'],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Sequence of keys to send. Keys can include keystrokes such as ALT+A, ENTER, BACKSPACE, etc.',
        jsonSchemaExamples: ['web scraper'],
      }),
    ),
  }).annotate({
    description:
      "The Send Keys action simulates real user input of key by key into a given string. It mimics real user behavior, such as the inability to type into invisible or read-only DOM elements. This action is useful for cases where explicit keystroke events are required, like auto-completing combo boxes. Unlike a similar 'input' action, which forces a specified value directly into an input selector, this action does not overwrite existing content.",
  }),
  Schema.Struct({
    ignoreIfNotPresent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
        jsonSchemaExamples: [false],
      }),
    ),
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Must be a valid CSS Selector',
        jsonSchemaExamples: ['.click-me'],
      }),
    ),
    skipLastIteration: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'It is only used for click action inside a loop only. Skips the last iteration.',
        jsonSchemaExamples: [true],
      }),
    ),
  }).annotate({
    description:
      'Clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
  }),
  Schema.Struct({
    ignoreIfNotPresent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
        jsonSchemaExamples: [false],
      }),
    ),
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Must be a valid CSS Selector',
        jsonSchemaExamples: ['.double-click-me'],
      }),
    ),
    skipLastIteration: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'It is only used for click action inside a loop only. Skips the last iteration.',
        jsonSchemaExamples: [true],
      }),
    ),
  }).annotate({
    description:
      'Double clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
  }),
  Schema.Struct({
    ignoreIfNotPresent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
        jsonSchemaExamples: [false],
      }),
    ),
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Must be a valid CSS Selector for the target element.',
        jsonSchemaExamples: ['.js-click-me'],
      }),
    ),
    skipLastIteration: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'It is only used for click action inside a loop only. Skips the last iteration.',
        jsonSchemaExamples: [true],
      }),
    ),
  }).annotate({
    description:
      'Click on an element with the specified CSS Selector. JS Click internally invokes a script (Javascript) that clicks the element.',
  }),
  Schema.Struct({
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Must be an any valid CSS Selector inside the parent form to submit.',
        jsonSchemaExamples: ['.some-element-inside-form'],
      }),
    ),
  }).annotate({
    description:
      'Submit the specified form. This action is useful for forms without explicit submit buttons, such as single-input Search forms.',
  }),
  Schema.Struct({
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Must be a valid CSS Selector for the target element.',
        jsonSchemaExamples: [':root'],
      }),
    ),
  }).annotate({ description: 'Wait for the target element to become visible on the page.' }),
  Schema.Struct({
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Must be a valid CSS Selector for the target element.',
        jsonSchemaExamples: ['#some-element'],
      }),
    ),
  }).annotate({ description: 'Wait for the target element to become invisible on the page.' }),
  Schema.Struct({
    waitDelay: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Wait time (in milliseconds).',
        jsonSchemaExamples: ['5000'],
      }),
    ),
  }).annotate({ description: 'Wait for the specified amount of time.' }),
  Schema.Struct({
    script: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The JavaScript snippet to run',
        jsonSchemaExamples: ['console.log("It works!")'],
      }),
    ),
  }).annotate({ description: "Executes the Javascript passes as 'script' parameter" }),
  Schema.Struct({
    actions: Schema.Array(Schema.suspend(() => ActionSchema))
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({ description: 'list of actions combined in the loop are executed step-by-step' }),
    times: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "the number of times to execute the wrapped actions within the 'loop .. times' construction.",
        jsonSchemaExamples: [5],
      }),
    ),
  }).annotate({
    description:
      'Loop action combines a set of actions and executes it as many times as specified in the "times" parameter.',
  }),
  Schema.Struct({
    skipLastIteration: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'It is only used for loop actions only. Skips the last iteration.',
        jsonSchemaExamples: [true],
      }),
    ),
  }).annotate({
    description:
      'Sometimes it is necessary to retrieve the HTML content of a web page multiple times in a single request. This action is for that.',
  }),
  Schema.Struct({
    scrollByPixels: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Scrolls a web page by the number of pixels specified by 'scrollByPixels' parameter.",
        jsonSchemaExamples: [650],
      }),
    ),
    scrollingElementSelector: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optionally specify here a valid CSS Selector of scrolling element.',
        jsonSchemaExamples: ['#scroll-panel'],
      }),
    ),
    selector: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Some websites require clicking 'More' button while scrolling a page. Put here 'More' button valid CSS Selector.",
        jsonSchemaExamples: ['.more-button'],
      }),
    ),
    times: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of times to scroll down a web page.',
        jsonSchemaExamples: [3],
      }),
    ),
  }).annotate({
    description:
      "Scroll a page down to load more content, simulating user interaction with infinite scrolled pages. Or specify the element's CSS Selector to click for loading more content.",
  }),
])

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const InitialCookieSchema = Schema.Struct({
  domain: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['.twitter.com'] })),
  expirationDate: Schema.optionalKey(
    Schema.Number.annotate({ jsonSchemaExamples: [1762900726.409761] }),
  ),
  hostOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  httpOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['auth_token'] })),
  path: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/'] })),
  sameSite: Schema.optionalKey(Schema.Literals(['unspecified', 'strict', 'lax', 'no_restriction'])),
  secure: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  session: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  storeID: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
  value: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['46fd9fed1ab8b0b0e231ac3f'] }),
  ),
}).annotate({
  description:
    'InitialCookie structure keep cookies that optionally can be passed to the new fetcher crawl a website that requires a login. Generate Cookies array with EditThisCookie chrome extension.',
})

export type InitialCookie = Schema.Schema.Type<typeof InitialCookieSchema>

export const FetchrequestSchema = Schema.Struct({
  actions: Schema.Array(ActionSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages. _(Chrome fetcher type only)_',
    }),
  ignoreHTTPStatusErrCodes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
    }),
  ),
  initialCookies: Schema.Array(InitialCookieSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
    }),
  output: Schema.Literals(['buffer', 'file'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('buffer')))
    .annotate({
      description:
        'If set to _file_, the content of downloaded HTML is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, downloaded content is returned in the response body.',
    }),
  proxy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
      jsonSchemaExamples: ['country-sk'],
    }),
  ),
  type: Schema.Literals(['base', 'chrome']).annotate({
    description:
      'If set to `base`, the Base fetcher is used for downloading web page content. Use `chrome` for fetching content with a Headless chrome browser. If omitted `base` fetcher is used by default.',
  }),
  url: Schema.String.annotate({ description: 'Specify URL to download.' }),
  waitDelay: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load. _(Chrome fetcher type only)_',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      actions: [{ waitFor: { waitForSelector: ':root' } }],
      output: 'buffer',
      proxy: 'country-any',
      type: 'base',
      url: 'https://ipapi.co/json/',
    },
  ],
})

export type Fetchrequest = Schema.Schema.Type<typeof FetchrequestSchema>

type FieldType = {
  attrs: readonly ('text' | 'href' | 'src' | 'alt')[]
  details?: Schema.Schema.Type<typeof ParserequestSchema>
  filters?: readonly (
    | { name?: 'trim' | 'normal' | 'uppercase' | 'lowercase' | 'capitalize' | 'concatinate' }
    | { name?: string; param?: string }
  )[]
  name: string
  selector: string
  type: 0 | 1 | 2
}

export const FieldSchema: Schema.Codec<FieldType, unknown> = Schema.Struct({
  attrs: Schema.Array(Schema.Literals(['text', 'href', 'src', 'alt'])).annotate({
    description:
      'A set of attributes to extract from a Field. Find more information about attributes',
  }),
  details: Schema.optionalKey(
    Schema.suspend(() => ParserequestSchema).annotate({
      description:
        'Details themself represent independent Parse request that extracts data from linked pages.',
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.Literals([
              'trim',
              'normal',
              'uppercase',
              'lowercase',
              'capitalize',
              'concatinate',
            ]),
          ),
        }),
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['regex'] })),
          param: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['[\\\\d.]+'] })),
        }),
      ]),
    ).annotate({ description: 'Filters are used to pre-processing of text data when extracting.' }),
  ),
  name: Schema.String.annotate({ description: 'Field name is used to aggregate results.' }),
  selector: Schema.String.annotate({
    description: 'Selector represents a CSS selector for data extraction within the given block.',
    jsonSchemaExamples: ['#cards a'],
  }),
  type: Schema.Literals([0, 1, 2]).annotate({
    description: 'Selector type. ( 0 - image, 1 - text, 2 - link)',
  }),
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

type ParserequestType = {
  commonParent?: string
  fields: readonly Schema.Schema.Type<typeof FieldSchema>[]
  format: 'csv' | 'json' | 'jsonl' | 'excel' | 'xml'
  name: string
  paginator?: Schema.Schema.Type<typeof PaginatorSchema>
  path?: boolean
  request?: Schema.Schema.Type<typeof FetchrequestSchema>
}

export const ParserequestSchema: Schema.Codec<ParserequestType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    commonParent: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
        jsonSchemaExamples: ['.common-block'],
      }),
    ),
    fields: Schema.Array(Schema.suspend(() => FieldSchema)).annotate({
      description:
        'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
    }),
    format: Schema.Literals(['csv', 'json', 'jsonl', 'excel', 'xml']).annotate({
      description:
        'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
    }),
    name: Schema.String.annotate({ description: 'Collection name.' }),
    paginator: Schema.optionalKey(PaginatorSchema),
    path: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
    }),
    request: Schema.optionalKey(FetchrequestSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['proxy', 'type', 'url'].every((key) => key in input)))
  .annotate({
    jsonSchemaExamples: [
      {
        fields: [
          {
            attrs: ['text'],
            filters: [{ name: 'trim' }],
            name: 'Number',
            selector: '.badge-primary',
            type: 1,
          },
          {
            attrs: ['href', 'text'],
            filters: [{ name: 'trim' }],
            name: 'Name',
            selector: '#cards a',
            type: 2,
          },
          {
            attrs: ['src', 'alt'],
            filters: [{ name: 'trim' }],
            name: 'Picture',
            selector: '.card-img-top',
            type: 0,
          },
        ],
        format: 'json',
        name: 'test.dataflowkit.com',
        paginator: { nextPageSelector: '.page-item:nth-child(2) .page-link', pageNum: 2 },
        path: false,
        request: { type: 'chrome', url: 'https://test.dataflowkit.com/persons/page-0' },
      },
    ],
  })

export type Parserequest = Schema.Schema.Type<typeof ParserequestSchema>

export const SerprequestSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(FieldSchema).annotate({
      description:
        'Specify CSS selectors (patterns) used to gather data from Search Engine Result Pages.\n\nReady-to-use payloads for collecting search results from the most popular Search Engines are available. These payloads are customizable, though.\n',
    }),
  ),
  format: Schema.Literals(['csv', 'json', 'jsonl', 'excel', 'xml']).annotate({
    description:
      'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
  }),
  name: Schema.String.annotate({ description: 'Collection name.' }),
  pageNum: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Specify number of pages to crawl.' }),
  proxy: Schema.String.annotate({
    description:
      'Always specify proxy for sending SERP requests. Add choosen [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
    jsonSchemaExamples: ['country-any'],
  }),
  type: Schema.String.annotate({
    description:
      'For SERP requests you should _always_ use `chrome` type to fetch content with a Headless chrome browser',
    jsonSchemaExamples: ['chrome'],
  }),
  url: Schema.String.annotate({
    description:
      'url holds the link to a Search Engine to use, and other optional parameters like languages or country.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      commonParent: 'div[id].result',
      fields: [
        {
          attrs: ['href', 'text'],
          filters: [{ name: 'trim' }],
          name: 'link',
          selector: '.result__a',
          type: 2,
        },
        {
          attrs: ['text'],
          filters: [{ name: 'trim' }],
          name: 'description',
          selector: '.js-result-snippet',
          type: 1,
        },
      ],
      format: 'json',
      name: 'duckduckgo',
      request: {
        proxy: 'country-any',
        type: 'chrome',
        url: 'https://duckduckgo.com/?q=Dataflow+kit&ia=web',
      },
    },
  ],
})

export type Serprequest = Schema.Schema.Type<typeof SerprequestSchema>

export const Url2pdfrequestSchema = Schema.Struct({
  actions: Schema.Array(ActionSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
    }),
  ignoreHTTPStatusErrCodes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
    }),
  ),
  initialCookies: Schema.Array(InitialCookieSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
    }),
  landscape: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Paper orientation. Parameter landscape = false means portrait orientation. Set landscape to true for landscape page oriantation.',
  }),
  marginBottom: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.4))).annotate({
    description: 'Bottom Margin of the PDF (in inches)',
  }),
  marginLeft: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.4))).annotate({
    description: 'Left Margin of the PDF (in inches)',
  }),
  marginRight: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.4))).annotate({
    description: 'Right Margin of the PDF (in inches)',
  }),
  marginTop: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.4))).annotate({
    description: 'Top Margin of the PDF (in inches)',
  }),
  output: Schema.Literals(['buffer', 'file'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('buffer')))
    .annotate({
      description:
        'If set to _file_, the resulted PDF is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, PDF content is returned in the response body.',
    }),
  pageRanges: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify page ranges to convert. Defaults to the empty value, which means convert all pages.',
      jsonSchemaExamples: ['1-4, 6, 10-12'],
    }),
  ),
  paperSize: Schema.Literals(['A3', 'A4', 'A5', 'A6', 'Letter', 'Legal', 'Tabloid'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('A4')))
    .annotate({ description: 'Page size parameter consists of the most popular page formats.' }),
  printBackground: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Print background graphics in the PDF.',
  }),
  printHeaderFooter: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'printHeaderFooter  parameter consists of the date, name of the web page, the page URL, and how many pages the document you are printing.',
  }),
  proxy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
      jsonSchemaExamples: ['country-any'],
    }),
  ),
  scale: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description:
      'By default, PDF document content is generated according to dimensions of the original web page content. Using the `scale` parameter, you can specify a custom zoom factor from 0.1 to 5.0 of the webpage rendering.',
  }),
  url: Schema.String.annotate({
    description:
      'The full URL address (including HTTP/HTTPS) of a web page that you want to save as PDF',
  }),
  waitDelay: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.5))).annotate({
    description:
      'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      landscape: false,
      marginBottom: 0.4,
      marginLeft: 0.4,
      marginRight: 0.4,
      marginTop: 0.4,
      pageRanges: '',
      paperSize: 'A4',
      printBackground: false,
      printHeaderFooter: false,
      scale: 1,
      url: 'https://dataflowkit.com',
      waitDelay: 0.5,
    },
  ],
})

export type Url2pdfrequest = Schema.Schema.Type<typeof Url2pdfrequestSchema>

export const Url2screenshotrequestSchema = Schema.Struct({
  actions: Schema.Array(ActionSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
    }),
  clipSelector: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Captures a screenshot of specified CSS element on a web page.',
      jsonSchemaExamples: ['#css-element'],
    }),
  ),
  format: Schema.Literals(['png', 'jpeg'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('png')))
    .annotate({ description: 'Sets the Format of output image' }),
  fullPage: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'takes a screenshot of a full web page. It ignores offsetX, offsety, width and height argument values.',
  }),
  height: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(600)))
    .annotate({ description: 'Rectangle height in device independent pixels (dip).' }),
  ignoreHTTPStatusErrCodes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
    }),
  ),
  initialCookies: Schema.Array(InitialCookieSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
    }),
  offsetx: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'X offset in device independent pixels (dip).' }),
  offsety: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Y offset in device independent pixels (dip).' }),
  output: Schema.Literals(['buffer', 'file'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('buffer')))
    .annotate({
      description:
        'If set to _file_, the resulted screenshot is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, web site screenshot is returned in the response body.',
    }),
  printBackground: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Print background graphics in the PDF.',
  }),
  proxy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
      jsonSchemaExamples: ['country-any'],
    }),
  ),
  quality: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(80)))
    .annotate({
      description:
        'Sets the Quality of output image. Compression quality from range [0..100] (jpeg only).',
    }),
  scale: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
    description: 'Image scale factor. range [0.1 .. 3]',
  }),
  url: Schema.String.annotate({
    description:
      'The full URL address (including HTTP/HTTPS) of a web page that you want to capture',
  }),
  waitDelay: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.5))).annotate({
    description:
      'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
  }),
  width: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(800)))
    .annotate({ description: 'Rectangle width in device independent pixels (dip).' }),
}).annotate({
  jsonSchemaExamples: [
    {
      format: 'jpeg',
      height: 1080,
      quality: 80,
      scale: 1,
      url: 'https://dataflowkit.com',
      waitDelay: 0.5,
      width: 1920,
    },
  ],
})

export type Url2screenshotrequest = Schema.Schema.Type<typeof Url2screenshotrequestSchema>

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
  json: Schema.toStandardSchemaV1(Url2pdfrequestSchema),
})

export const postConvertUrlScreenshotHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Url2screenshotrequestSchema),
})

export const postFetchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FetchrequestSchema),
})

export const postParseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ParserequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postSerpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SerprequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
