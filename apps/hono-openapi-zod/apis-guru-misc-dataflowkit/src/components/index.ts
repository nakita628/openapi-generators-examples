import * as z from 'zod'

export const PaginatorSchema = z
  .object({
    nextPageSelector: z
      .string()
      .meta({ examples: ['.page-link'] })
      .exactOptional(),
    pageNum: z
      .int()
      .meta({ examples: [10] })
      .exactOptional(),
  })
  .meta({
    description:
      "Specify _Next link_ paginator on pages containing a link pointing to the next page. The next page link is extracted from a document by querying href attribute of a given element's CSS selector.",
  })
  .meta({ ref: 'Paginator' })

export type Paginator = z.infer<typeof PaginatorSchema>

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
  | { actions?: ActionType[]; times?: number }
  | { skipLastIteration?: boolean }
  | {
      scrollByPixels?: number
      scrollingElementSelector?: string
      selector?: string
      times?: number
    }

export const ActionSchema: z.ZodType<ActionType> = z
  .union([
    z
      .object({
        ignoreIfNotPresent: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        selector: z
          .string()
          .meta({ description: 'Must be a valid CSS Selector', examples: ['#search-form-editbox'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'The value to input.', examples: ['web scraper'] })
          .exactOptional(),
      })
      .meta({
        description:
          'Sets the value of an input field as if you had typed it in. You can also set the value of combo boxes, checkboxes, etc., using this action. In these cases, the value must be the value of the selected option, not visible text.',
      }),
    z
      .object({
        ignoreIfNotPresent: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        selector: z
          .string()
          .meta({ description: 'Must be a valid CSS Selector', examples: ['#search-form-editbox'] })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'Sequence of keys to send. Keys can include keystrokes such as ALT+A, ENTER, BACKSPACE, etc.',
            examples: ['web scraper'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          "The Send Keys action simulates real user input of key by key into a given string. It mimics real user behavior, such as the inability to type into invisible or read-only DOM elements. This action is useful for cases where explicit keystroke events are required, like auto-completing combo boxes. Unlike a similar 'input' action, which forces a specified value directly into an input selector, this action does not overwrite existing content.",
      }),
    z
      .object({
        ignoreIfNotPresent: z
          .boolean()
          .meta({
            description:
              'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            examples: [false],
          })
          .exactOptional(),
        selector: z
          .string()
          .meta({ description: 'Must be a valid CSS Selector', examples: ['.click-me'] })
          .exactOptional(),
        skipLastIteration: z
          .boolean()
          .meta({
            description:
              'It is only used for click action inside a loop only. Skips the last iteration.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
      }),
    z
      .object({
        ignoreIfNotPresent: z
          .boolean()
          .meta({
            description:
              'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            examples: [false],
          })
          .exactOptional(),
        selector: z
          .string()
          .meta({ description: 'Must be a valid CSS Selector', examples: ['.double-click-me'] })
          .exactOptional(),
        skipLastIteration: z
          .boolean()
          .meta({
            description:
              'It is only used for click action inside a loop only. Skips the last iteration.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Double clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
      }),
    z
      .object({
        ignoreIfNotPresent: z
          .boolean()
          .meta({
            description:
              'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            examples: [false],
          })
          .exactOptional(),
        selector: z
          .string()
          .meta({
            description: 'Must be a valid CSS Selector for the target element.',
            examples: ['.js-click-me'],
          })
          .exactOptional(),
        skipLastIteration: z
          .boolean()
          .meta({
            description:
              'It is only used for click action inside a loop only. Skips the last iteration.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Click on an element with the specified CSS Selector. JS Click internally invokes a script (Javascript) that clicks the element.',
      }),
    z
      .object({
        selector: z
          .string()
          .meta({
            description: 'Must be an any valid CSS Selector inside the parent form to submit.',
            examples: ['.some-element-inside-form'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Submit the specified form. This action is useful for forms without explicit submit buttons, such as single-input Search forms.',
      }),
    z
      .object({
        selector: z
          .string()
          .meta({
            description: 'Must be a valid CSS Selector for the target element.',
            examples: [':root'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Wait for the target element to become visible on the page.' }),
    z
      .object({
        selector: z
          .string()
          .meta({
            description: 'Must be a valid CSS Selector for the target element.',
            examples: ['#some-element'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Wait for the target element to become invisible on the page.' }),
    z
      .object({
        waitDelay: z
          .string()
          .meta({ description: 'Wait time (in milliseconds).', examples: ['5000'] })
          .exactOptional(),
      })
      .meta({ description: 'Wait for the specified amount of time.' }),
    z
      .object({
        script: z
          .string()
          .meta({
            description: 'The JavaScript snippet to run',
            examples: ['console.log("It works!")'],
          })
          .exactOptional(),
      })
      .meta({ description: "Executes the Javascript passes as 'script' parameter" }),
    z
      .object({
        actions: z
          .array(z.lazy(() => ActionSchema))
          .default([])
          .meta({ description: 'list of actions combined in the loop are executed step-by-step' })
          .exactOptional(),
        times: z
          .number()
          .meta({
            description:
              "the number of times to execute the wrapped actions within the 'loop .. times' construction.",
            examples: [5],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Loop action combines a set of actions and executes it as many times as specified in the "times" parameter.',
      }),
    z
      .object({
        skipLastIteration: z
          .boolean()
          .meta({
            description: 'It is only used for loop actions only. Skips the last iteration.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Sometimes it is necessary to retrieve the HTML content of a web page multiple times in a single request. This action is for that.',
      }),
    z
      .object({
        scrollByPixels: z
          .number()
          .meta({
            description:
              "Scrolls a web page by the number of pixels specified by 'scrollByPixels' parameter.",
            examples: [650],
          })
          .exactOptional(),
        scrollingElementSelector: z
          .string()
          .meta({
            description: 'Optionally specify here a valid CSS Selector of scrolling element.',
            examples: ['#scroll-panel'],
          })
          .exactOptional(),
        selector: z
          .string()
          .meta({
            description:
              "Some websites require clicking 'More' button while scrolling a page. Put here 'More' button valid CSS Selector.",
            examples: ['.more-button'],
          })
          .exactOptional(),
        times: z
          .int()
          .meta({ description: 'The number of times to scroll down a web page.', examples: [3] })
          .exactOptional(),
      })
      .meta({
        description:
          "Scroll a page down to load more content, simulating user interaction with infinite scrolled pages. Or specify the element's CSS Selector to click for loading more content.",
      }),
  ])
  .meta({ ref: 'action' })

export type Action = z.infer<typeof ActionSchema>

export const InitialCookieSchema = z
  .object({
    domain: z
      .string()
      .meta({ examples: ['.twitter.com'] })
      .exactOptional(),
    expirationDate: z
      .number()
      .meta({ examples: [1762900726.409761] })
      .exactOptional(),
    hostOnly: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    httpOnly: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    id: z
      .number()
      .meta({ examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['auth_token'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ examples: ['/'] })
      .exactOptional(),
    sameSite: z.enum(['unspecified', 'strict', 'lax', 'no_restriction']).exactOptional(),
    secure: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    session: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    storeID: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    value: z
      .string()
      .meta({ examples: ['46fd9fed1ab8b0b0e231ac3f'] })
      .exactOptional(),
  })
  .meta({
    description:
      'InitialCookie structure keep cookies that optionally can be passed to the new fetcher crawl a website that requires a login. Generate Cookies array with EditThisCookie chrome extension.',
  })
  .meta({ ref: 'initialCookie' })

export type InitialCookie = z.infer<typeof InitialCookieSchema>

export const FetchrequestSchema = z
  .object({
    actions: z
      .array(ActionSchema)
      .default([])
      .meta({
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages. _(Chrome fetcher type only)_',
      })
      .exactOptional(),
    ignoreHTTPStatusErrCodes: z
      .boolean()
      .meta({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      })
      .exactOptional(),
    initialCookies: z
      .array(InitialCookieSchema)
      .default([])
      .meta({
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
      })
      .exactOptional(),
    output: z
      .enum(['buffer', 'file'])
      .default('buffer')
      .meta({
        description:
          'If set to _file_, the content of downloaded HTML is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, downloaded content is returned in the response body.',
      })
      .exactOptional(),
    proxy: z
      .string()
      .meta({
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
        examples: ['country-sk'],
      })
      .exactOptional(),
    type: z
      .enum(['base', 'chrome'])
      .meta({
        description:
          'If set to `base`, the Base fetcher is used for downloading web page content. Use `chrome` for fetching content with a Headless chrome browser. If omitted `base` fetcher is used by default.',
      }),
    url: z.string().meta({ description: 'Specify URL to download.' }),
    waitDelay: z
      .number()
      .meta({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load. _(Chrome fetcher type only)_',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        actions: [{ waitFor: { waitForSelector: ':root' } }],
        output: 'buffer',
        proxy: 'country-any',
        type: 'base',
        url: 'https://ipapi.co/json/',
      },
    ],
  })
  .meta({ ref: 'fetchrequest' })

export type Fetchrequest = z.infer<typeof FetchrequestSchema>

type FieldType = {
  attrs: ('text' | 'href' | 'src' | 'alt')[]
  details?: z.infer<typeof ParserequestSchema>
  filters?: (
    | { name?: 'trim' | 'normal' | 'uppercase' | 'lowercase' | 'capitalize' | 'concatinate' }
    | { name?: string; param?: string }
  )[]
  name: string
  selector: string
  type: 0 | 1 | 2
}

export const FieldSchema: z.ZodType<FieldType> = z
  .object({
    attrs: z
      .array(z.enum(['text', 'href', 'src', 'alt']))
      .meta({
        description:
          'A set of attributes to extract from a Field. Find more information about attributes',
      }),
    details: z
      .lazy(() => ParserequestSchema)
      .meta({
        description:
          'Details themself represent independent Parse request that extracts data from linked pages.',
      })
      .exactOptional(),
    filters: z
      .array(
        z.union([
          z.object({
            name: z
              .enum(['trim', 'normal', 'uppercase', 'lowercase', 'capitalize', 'concatinate'])
              .exactOptional(),
          }),
          z.object({
            name: z
              .string()
              .meta({ examples: ['regex'] })
              .exactOptional(),
            param: z
              .string()
              .meta({ examples: ['[\\\\d.]+'] })
              .exactOptional(),
          }),
        ]),
      )
      .meta({ description: 'Filters are used to pre-processing of text data when extracting.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Field name is used to aggregate results.' }),
    selector: z
      .string()
      .meta({
        description:
          'Selector represents a CSS selector for data extraction within the given block.',
        examples: ['#cards a'],
      }),
    type: z
      .union([z.literal(0), z.literal(1), z.literal(2)])
      .meta({ description: 'Selector type. ( 0 - image, 1 - text, 2 - link)' }),
  })
  .meta({ ref: 'field' })

export type Field = z.infer<typeof FieldSchema>

type ParserequestType = {
  commonParent?: string
  fields: z.infer<typeof FieldSchema>[]
  format: 'csv' | 'json' | 'jsonl' | 'excel' | 'xml'
  name: string
  paginator?: z.infer<typeof PaginatorSchema>
  path?: boolean
  request?: z.infer<typeof FetchrequestSchema>
}

export const ParserequestSchema: z.ZodType<ParserequestType> = z
  .looseObject({
    commonParent: z
      .string()
      .meta({
        description:
          'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
        examples: ['.common-block'],
      })
      .exactOptional(),
    fields: z
      .array(z.lazy(() => FieldSchema))
      .meta({
        description:
          'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
      }),
    format: z
      .enum(['csv', 'json', 'jsonl', 'excel', 'xml'])
      .meta({
        description:
          'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
      }),
    name: z.string().meta({ description: 'Collection name.' }),
    paginator: PaginatorSchema.exactOptional(),
    path: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
      })
      .exactOptional(),
    request: FetchrequestSchema.exactOptional(),
  })
  .refine((val) => ['proxy', 'type', 'url'].every((key) => key in val))
  .meta({
    examples: [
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
  .meta({ ref: 'parserequest' })

export type Parserequest = z.infer<typeof ParserequestSchema>

export const SerprequestSchema = z
  .object({
    fields: z
      .array(FieldSchema)
      .meta({
        description:
          'Specify CSS selectors (patterns) used to gather data from Search Engine Result Pages.\n\nReady-to-use payloads for collecting search results from the most popular Search Engines are available. These payloads are customizable, though.\n',
      })
      .exactOptional(),
    format: z
      .enum(['csv', 'json', 'jsonl', 'excel', 'xml'])
      .meta({
        description:
          'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
      }),
    name: z.string().meta({ description: 'Collection name.' }),
    pageNum: z
      .int()
      .default(1)
      .meta({ description: 'Specify number of pages to crawl.' })
      .exactOptional(),
    proxy: z
      .string()
      .meta({
        description:
          'Always specify proxy for sending SERP requests. Add choosen [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
        examples: ['country-any'],
      }),
    type: z
      .string()
      .meta({
        description:
          'For SERP requests you should _always_ use `chrome` type to fetch content with a Headless chrome browser',
        examples: ['chrome'],
      }),
    url: z
      .string()
      .meta({
        description:
          'url holds the link to a Search Engine to use, and other optional parameters like languages or country.',
      }),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'serprequest' })

export type Serprequest = z.infer<typeof SerprequestSchema>

export const Url2pdfrequestSchema = z
  .object({
    actions: z
      .array(ActionSchema)
      .default([])
      .meta({
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
      })
      .exactOptional(),
    ignoreHTTPStatusErrCodes: z
      .boolean()
      .meta({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      })
      .exactOptional(),
    initialCookies: z
      .array(InitialCookieSchema)
      .default([])
      .meta({
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
      })
      .exactOptional(),
    landscape: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Paper orientation. Parameter landscape = false means portrait orientation. Set landscape to true for landscape page oriantation.',
      })
      .exactOptional(),
    marginBottom: z
      .number()
      .default(0.4)
      .meta({ description: 'Bottom Margin of the PDF (in inches)' })
      .exactOptional(),
    marginLeft: z
      .number()
      .default(0.4)
      .meta({ description: 'Left Margin of the PDF (in inches)' })
      .exactOptional(),
    marginRight: z
      .number()
      .default(0.4)
      .meta({ description: 'Right Margin of the PDF (in inches)' })
      .exactOptional(),
    marginTop: z
      .number()
      .default(0.4)
      .meta({ description: 'Top Margin of the PDF (in inches)' })
      .exactOptional(),
    output: z
      .enum(['buffer', 'file'])
      .default('buffer')
      .meta({
        description:
          'If set to _file_, the resulted PDF is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, PDF content is returned in the response body.',
      })
      .exactOptional(),
    pageRanges: z
      .string()
      .meta({
        description:
          'Specify page ranges to convert. Defaults to the empty value, which means convert all pages.',
        examples: ['1-4, 6, 10-12'],
      })
      .exactOptional(),
    paperSize: z
      .enum(['A3', 'A4', 'A5', 'A6', 'Letter', 'Legal', 'Tabloid'])
      .default('A4')
      .meta({ description: 'Page size parameter consists of the most popular page formats.' })
      .exactOptional(),
    printBackground: z
      .boolean()
      .default(false)
      .meta({ description: 'Print background graphics in the PDF.' })
      .exactOptional(),
    printHeaderFooter: z
      .boolean()
      .default(false)
      .meta({
        description:
          'printHeaderFooter  parameter consists of the date, name of the web page, the page URL, and how many pages the document you are printing.',
      })
      .exactOptional(),
    proxy: z
      .string()
      .meta({
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
        examples: ['country-any'],
      })
      .exactOptional(),
    scale: z
      .number()
      .default(1)
      .meta({
        description:
          'By default, PDF document content is generated according to dimensions of the original web page content. Using the `scale` parameter, you can specify a custom zoom factor from 0.1 to 5.0 of the webpage rendering.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The full URL address (including HTTP/HTTPS) of a web page that you want to save as PDF',
      }),
    waitDelay: z
      .number()
      .default(0.5)
      .meta({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'url2pdfrequest' })

export type Url2pdfrequest = z.infer<typeof Url2pdfrequestSchema>

export const Url2screenshotrequestSchema = z
  .object({
    actions: z
      .array(ActionSchema)
      .default([])
      .meta({
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
      })
      .exactOptional(),
    clipSelector: z
      .string()
      .meta({
        description: 'Captures a screenshot of specified CSS element on a web page.',
        examples: ['#css-element'],
      })
      .exactOptional(),
    format: z
      .enum(['png', 'jpeg'])
      .default('png')
      .meta({ description: 'Sets the Format of output image' })
      .exactOptional(),
    fullPage: z
      .boolean()
      .default(false)
      .meta({
        description:
          'takes a screenshot of a full web page. It ignores offsetX, offsety, width and height argument values.',
      })
      .exactOptional(),
    height: z
      .int()
      .default(600)
      .meta({ description: 'Rectangle height in device independent pixels (dip).' })
      .exactOptional(),
    ignoreHTTPStatusErrCodes: z
      .boolean()
      .meta({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      })
      .exactOptional(),
    initialCookies: z
      .array(InitialCookieSchema)
      .default([])
      .meta({
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
      })
      .exactOptional(),
    offsetx: z
      .int()
      .default(0)
      .meta({ description: 'X offset in device independent pixels (dip).' })
      .exactOptional(),
    offsety: z
      .int()
      .default(0)
      .meta({ description: 'Y offset in device independent pixels (dip).' })
      .exactOptional(),
    output: z
      .enum(['buffer', 'file'])
      .default('buffer')
      .meta({
        description:
          'If set to _file_, the resulted screenshot is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, web site screenshot is returned in the response body.',
      })
      .exactOptional(),
    printBackground: z
      .boolean()
      .default(false)
      .meta({ description: 'Print background graphics in the PDF.' })
      .exactOptional(),
    proxy: z
      .string()
      .meta({
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
        examples: ['country-any'],
      })
      .exactOptional(),
    quality: z
      .int()
      .default(80)
      .meta({
        description:
          'Sets the Quality of output image. Compression quality from range [0..100] (jpeg only).',
      })
      .exactOptional(),
    scale: z
      .number()
      .default(1)
      .meta({ description: 'Image scale factor. range [0.1 .. 3]' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The full URL address (including HTTP/HTTPS) of a web page that you want to capture',
      }),
    waitDelay: z
      .number()
      .default(0.5)
      .meta({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
      })
      .exactOptional(),
    width: z
      .int()
      .default(800)
      .meta({ description: 'Rectangle width in device independent pixels (dip).' })
      .exactOptional(),
  })
  .meta({
    examples: [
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
  .meta({ ref: 'url2screenshotrequest' })

export type Url2screenshotrequest = z.infer<typeof Url2screenshotrequestSchema>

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
