import * as v from 'valibot'

export const PaginatorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageSelector: v.pipe(v.string(), v.metadata({ examples: ['.page-link'] })),
        pageNum: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      }),
    ),
    v.description(
      "Specify _Next link_ paginator on pages containing a link pointing to the next page. The next page link is extracted from a document by querying href attribute of a given element's CSS selector.",
    ),
  ),
  v.metadata({ ref: 'Paginator' }),
)

export type Paginator = v.InferOutput<typeof PaginatorSchema>

type ActionType =
  | {
      ignoreIfNotPresent?: boolean | undefined
      selector?: string | undefined
      value?: string | undefined
    }
  | {
      ignoreIfNotPresent?: boolean | undefined
      selector?: string | undefined
      value?: string | undefined
    }
  | {
      ignoreIfNotPresent?: boolean | undefined
      selector?: string | undefined
      skipLastIteration?: boolean | undefined
    }
  | {
      ignoreIfNotPresent?: boolean | undefined
      selector?: string | undefined
      skipLastIteration?: boolean | undefined
    }
  | {
      ignoreIfNotPresent?: boolean | undefined
      selector?: string | undefined
      skipLastIteration?: boolean | undefined
    }
  | { selector?: string | undefined }
  | { selector?: string | undefined }
  | { selector?: string | undefined }
  | { waitDelay?: string | undefined }
  | { script?: string | undefined }
  | { actions?: ActionType[] | undefined; times?: number | undefined }
  | { skipLastIteration?: boolean | undefined }
  | {
      scrollByPixels?: number | undefined
      scrollingElementSelector?: string | undefined
      selector?: string | undefined
      times?: number | undefined
    }

export const ActionSchema: v.GenericSchema<ActionType> = v.pipe(
  v.union([
    v.pipe(
      v.partial(
        v.object({
          ignoreIfNotPresent: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          selector: v.pipe(
            v.string(),
            v.description('Must be a valid CSS Selector'),
            v.metadata({ examples: ['#search-form-editbox'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value to input.'),
            v.metadata({ examples: ['web scraper'] }),
          ),
        }),
      ),
      v.description(
        'Sets the value of an input field as if you had typed it in. You can also set the value of combo boxes, checkboxes, etc., using this action. In these cases, the value must be the value of the selected option, not visible text.',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          ignoreIfNotPresent: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          selector: v.pipe(
            v.string(),
            v.description('Must be a valid CSS Selector'),
            v.metadata({ examples: ['#search-form-editbox'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description(
              'Sequence of keys to send. Keys can include keystrokes such as ALT+A, ENTER, BACKSPACE, etc.',
            ),
            v.metadata({ examples: ['web scraper'] }),
          ),
        }),
      ),
      v.description(
        "The Send Keys action simulates real user input of key by key into a given string. It mimics real user behavior, such as the inability to type into invisible or read-only DOM elements. This action is useful for cases where explicit keystroke events are required, like auto-completing combo boxes. Unlike a similar 'input' action, which forces a specified value directly into an input selector, this action does not overwrite existing content.",
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          ignoreIfNotPresent: v.pipe(
            v.boolean(),
            v.description(
              'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            ),
            v.metadata({ examples: [false] }),
          ),
          selector: v.pipe(
            v.string(),
            v.description('Must be a valid CSS Selector'),
            v.metadata({ examples: ['.click-me'] }),
          ),
          skipLastIteration: v.pipe(
            v.boolean(),
            v.description(
              'It is only used for click action inside a loop only. Skips the last iteration.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description(
        'Clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          ignoreIfNotPresent: v.pipe(
            v.boolean(),
            v.description(
              'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            ),
            v.metadata({ examples: [false] }),
          ),
          selector: v.pipe(
            v.string(),
            v.description('Must be a valid CSS Selector'),
            v.metadata({ examples: ['.double-click-me'] }),
          ),
          skipLastIteration: v.pipe(
            v.boolean(),
            v.description(
              'It is only used for click action inside a loop only. Skips the last iteration.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description(
        'Double clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          ignoreIfNotPresent: v.pipe(
            v.boolean(),
            v.description(
              'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            ),
            v.metadata({ examples: [false] }),
          ),
          selector: v.pipe(
            v.string(),
            v.description('Must be a valid CSS Selector for the target element.'),
            v.metadata({ examples: ['.js-click-me'] }),
          ),
          skipLastIteration: v.pipe(
            v.boolean(),
            v.description(
              'It is only used for click action inside a loop only. Skips the last iteration.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description(
        'Click on an element with the specified CSS Selector. JS Click internally invokes a script (Javascript) that clicks the element.',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          selector: v.pipe(
            v.string(),
            v.description('Must be an any valid CSS Selector inside the parent form to submit.'),
            v.metadata({ examples: ['.some-element-inside-form'] }),
          ),
        }),
      ),
      v.description(
        'Submit the specified form. This action is useful for forms without explicit submit buttons, such as single-input Search forms.',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          selector: v.pipe(
            v.string(),
            v.description('Must be a valid CSS Selector for the target element.'),
            v.metadata({ examples: [':root'] }),
          ),
        }),
      ),
      v.description('Wait for the target element to become visible on the page.'),
    ),
    v.pipe(
      v.partial(
        v.object({
          selector: v.pipe(
            v.string(),
            v.description('Must be a valid CSS Selector for the target element.'),
            v.metadata({ examples: ['#some-element'] }),
          ),
        }),
      ),
      v.description('Wait for the target element to become invisible on the page.'),
    ),
    v.pipe(
      v.partial(
        v.object({
          waitDelay: v.pipe(
            v.string(),
            v.description('Wait time (in milliseconds).'),
            v.metadata({ examples: ['5000'] }),
          ),
        }),
      ),
      v.description('Wait for the specified amount of time.'),
    ),
    v.pipe(
      v.partial(
        v.object({
          script: v.pipe(
            v.string(),
            v.description('The JavaScript snippet to run'),
            v.metadata({ examples: ['console.log("It works!")'] }),
          ),
        }),
      ),
      v.description("Executes the Javascript passes as 'script' parameter"),
    ),
    v.pipe(
      v.object({
        actions: v.pipe(
          v.optional(v.array(v.lazy(() => ActionSchema)), []),
          v.description('list of actions combined in the loop are executed step-by-step'),
        ),
        times: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "the number of times to execute the wrapped actions within the 'loop .. times' construction.",
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
      }),
      v.description(
        'Loop action combines a set of actions and executes it as many times as specified in the "times" parameter.',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          skipLastIteration: v.pipe(
            v.boolean(),
            v.description('It is only used for loop actions only. Skips the last iteration.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      v.description(
        'Sometimes it is necessary to retrieve the HTML content of a web page multiple times in a single request. This action is for that.',
      ),
    ),
    v.pipe(
      v.partial(
        v.object({
          scrollByPixels: v.pipe(
            v.number(),
            v.description(
              "Scrolls a web page by the number of pixels specified by 'scrollByPixels' parameter.",
            ),
            v.metadata({ examples: [650] }),
          ),
          scrollingElementSelector: v.pipe(
            v.string(),
            v.description('Optionally specify here a valid CSS Selector of scrolling element.'),
            v.metadata({ examples: ['#scroll-panel'] }),
          ),
          selector: v.pipe(
            v.string(),
            v.description(
              "Some websites require clicking 'More' button while scrolling a page. Put here 'More' button valid CSS Selector.",
            ),
            v.metadata({ examples: ['.more-button'] }),
          ),
          times: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of times to scroll down a web page.'),
            v.metadata({ examples: [3] }),
          ),
        }),
      ),
      v.description(
        "Scroll a page down to load more content, simulating user interaction with infinite scrolled pages. Or specify the element's CSS Selector to click for loading more content.",
      ),
    ),
  ]),
  v.metadata({ ref: 'action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const InitialCookieSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domain: v.pipe(v.string(), v.metadata({ examples: ['.twitter.com'] })),
        expirationDate: v.pipe(v.number(), v.metadata({ examples: [1762900726.409761] })),
        hostOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        httpOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        id: v.pipe(v.number(), v.metadata({ examples: [1] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['auth_token'] })),
        path: v.pipe(v.string(), v.metadata({ examples: ['/'] })),
        sameSite: v.picklist(['unspecified', 'strict', 'lax', 'no_restriction']),
        secure: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        session: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        storeID: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        value: v.pipe(v.string(), v.metadata({ examples: ['46fd9fed1ab8b0b0e231ac3f'] })),
      }),
    ),
    v.description(
      'InitialCookie structure keep cookies that optionally can be passed to the new fetcher crawl a website that requires a login. Generate Cookies array with EditThisCookie chrome extension.',
    ),
  ),
  v.metadata({ ref: 'initialCookie' }),
)

export type InitialCookie = v.InferOutput<typeof InitialCookieSchema>

export const FetchrequestSchema = v.pipe(
  v.pipe(
    v.object({
      actions: v.pipe(
        v.optional(v.array(ActionSchema), []),
        v.description(
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages. _(Chrome fetcher type only)_',
        ),
      ),
      ignoreHTTPStatusErrCodes: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
          ),
        ),
      ),
      initialCookies: v.pipe(
        v.optional(v.array(InitialCookieSchema), []),
        v.description(
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        ),
      ),
      output: v.pipe(
        v.optional(v.picklist(['buffer', 'file']), 'buffer'),
        v.description(
          'If set to _file_, the content of downloaded HTML is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, downloaded content is returned in the response body.',
        ),
      ),
      proxy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
          ),
          v.metadata({ examples: ['country-sk'] }),
        ),
      ),
      type: v.pipe(
        v.picklist(['base', 'chrome']),
        v.description(
          'If set to `base`, the Base fetcher is used for downloading web page content. Use `chrome` for fetching content with a Headless chrome browser. If omitted `base` fetcher is used by default.',
        ),
      ),
      url: v.pipe(v.string(), v.description('Specify URL to download.')),
      waitDelay: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load. _(Chrome fetcher type only)_',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          actions: [{ waitFor: { waitForSelector: ':root' } }],
          output: 'buffer',
          proxy: 'country-any',
          type: 'base',
          url: 'https://ipapi.co/json/',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'fetchrequest' }),
)

export type Fetchrequest = v.InferOutput<typeof FetchrequestSchema>

type FieldType = {
  attrs: ('text' | 'href' | 'src' | 'alt')[]
  details?: v.InferOutput<typeof ParserequestSchema> | undefined
  filters?:
    | (
        | {
            name?:
              | 'trim'
              | 'normal'
              | 'uppercase'
              | 'lowercase'
              | 'capitalize'
              | 'concatinate'
              | undefined
          }
        | { name?: string | undefined; param?: string | undefined }
      )[]
    | undefined
  name: string
  selector: string
  type: 0 | 1 | 2
}

export const FieldSchema: v.GenericSchema<FieldType> = v.pipe(
  v.object({
    attrs: v.pipe(
      v.array(v.picklist(['text', 'href', 'src', 'alt'])),
      v.description(
        'A set of attributes to extract from a Field. Find more information about attributes',
      ),
    ),
    details: v.optional(
      v.pipe(
        v.lazy(() => ParserequestSchema),
        v.description(
          'Details themself represent independent Parse request that extracts data from linked pages.',
        ),
      ),
    ),
    filters: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.partial(
              v.object({
                name: v.picklist([
                  'trim',
                  'normal',
                  'uppercase',
                  'lowercase',
                  'capitalize',
                  'concatinate',
                ]),
              }),
            ),
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.metadata({ examples: ['regex'] })),
                param: v.pipe(v.string(), v.metadata({ examples: ['[\\\\d.]+'] })),
              }),
            ),
          ]),
        ),
        v.description('Filters are used to pre-processing of text data when extracting.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Field name is used to aggregate results.')),
    selector: v.pipe(
      v.string(),
      v.description(
        'Selector represents a CSS selector for data extraction within the given block.',
      ),
      v.metadata({ examples: ['#cards a'] }),
    ),
    type: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2)]),
      v.description('Selector type. ( 0 - image, 1 - text, 2 - link)'),
    ),
  }),
  v.metadata({ ref: 'field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

type ParserequestType = {
  commonParent?: string | undefined
  fields: v.InferOutput<typeof FieldSchema>[]
  format: 'csv' | 'json' | 'jsonl' | 'excel' | 'xml'
  name: string
  paginator?: v.InferOutput<typeof PaginatorSchema> | undefined
  path?: boolean | undefined
  request?: v.InferOutput<typeof FetchrequestSchema> | undefined
}

export const ParserequestSchema: v.GenericSchema<ParserequestType> = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        commonParent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
            ),
            v.metadata({ examples: ['.common-block'] }),
          ),
        ),
        fields: v.pipe(
          v.array(v.lazy(() => FieldSchema)),
          v.description(
            'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
          ),
        ),
        format: v.pipe(
          v.picklist(['csv', 'json', 'jsonl', 'excel', 'xml']),
          v.description(
            'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Collection name.')),
        paginator: v.optional(PaginatorSchema),
        path: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
          ),
        ),
        request: v.optional(FetchrequestSchema),
      }),
      v.check((input) => ['proxy', 'type', 'url'].every((key) => key in input)),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'parserequest' }),
)

export type Parserequest = v.InferOutput<typeof ParserequestSchema>

export const SerprequestSchema = v.pipe(
  v.pipe(
    v.object({
      fields: v.optional(
        v.pipe(
          v.array(FieldSchema),
          v.description(
            'Specify CSS selectors (patterns) used to gather data from Search Engine Result Pages.\n\nReady-to-use payloads for collecting search results from the most popular Search Engines are available. These payloads are customizable, though.\n',
          ),
        ),
      ),
      format: v.pipe(
        v.picklist(['csv', 'json', 'jsonl', 'excel', 'xml']),
        v.description(
          'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Collection name.')),
      pageNum: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description('Specify number of pages to crawl.'),
      ),
      proxy: v.pipe(
        v.string(),
        v.description(
          'Always specify proxy for sending SERP requests. Add choosen [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
        ),
        v.metadata({ examples: ['country-any'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'For SERP requests you should _always_ use `chrome` type to fetch content with a Headless chrome browser',
        ),
        v.metadata({ examples: ['chrome'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'url holds the link to a Search Engine to use, and other optional parameters like languages or country.',
        ),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'serprequest' }),
)

export type Serprequest = v.InferOutput<typeof SerprequestSchema>

export const Url2pdfrequestSchema = v.pipe(
  v.pipe(
    v.object({
      actions: v.pipe(
        v.optional(v.array(ActionSchema), []),
        v.description(
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
        ),
      ),
      ignoreHTTPStatusErrCodes: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
          ),
        ),
      ),
      initialCookies: v.pipe(
        v.optional(v.array(InitialCookieSchema), []),
        v.description(
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        ),
      ),
      landscape: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Paper orientation. Parameter landscape = false means portrait orientation. Set landscape to true for landscape page oriantation.',
        ),
      ),
      marginBottom: v.pipe(
        v.optional(v.number(), 0.4),
        v.description('Bottom Margin of the PDF (in inches)'),
      ),
      marginLeft: v.pipe(
        v.optional(v.number(), 0.4),
        v.description('Left Margin of the PDF (in inches)'),
      ),
      marginRight: v.pipe(
        v.optional(v.number(), 0.4),
        v.description('Right Margin of the PDF (in inches)'),
      ),
      marginTop: v.pipe(
        v.optional(v.number(), 0.4),
        v.description('Top Margin of the PDF (in inches)'),
      ),
      output: v.pipe(
        v.optional(v.picklist(['buffer', 'file']), 'buffer'),
        v.description(
          'If set to _file_, the resulted PDF is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, PDF content is returned in the response body.',
        ),
      ),
      pageRanges: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specify page ranges to convert. Defaults to the empty value, which means convert all pages.',
          ),
          v.metadata({ examples: ['1-4, 6, 10-12'] }),
        ),
      ),
      paperSize: v.pipe(
        v.optional(v.picklist(['A3', 'A4', 'A5', 'A6', 'Letter', 'Legal', 'Tabloid']), 'A4'),
        v.description('Page size parameter consists of the most popular page formats.'),
      ),
      printBackground: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Print background graphics in the PDF.'),
      ),
      printHeaderFooter: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'printHeaderFooter  parameter consists of the date, name of the web page, the page URL, and how many pages the document you are printing.',
        ),
      ),
      proxy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
          ),
          v.metadata({ examples: ['country-any'] }),
        ),
      ),
      scale: v.pipe(
        v.optional(v.number(), 1),
        v.description(
          'By default, PDF document content is generated according to dimensions of the original web page content. Using the `scale` parameter, you can specify a custom zoom factor from 0.1 to 5.0 of the webpage rendering.',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The full URL address (including HTTP/HTTPS) of a web page that you want to save as PDF',
        ),
      ),
      waitDelay: v.pipe(
        v.optional(v.number(), 0.5),
        v.description(
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
        ),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'url2pdfrequest' }),
)

export type Url2pdfrequest = v.InferOutput<typeof Url2pdfrequestSchema>

export const Url2screenshotrequestSchema = v.pipe(
  v.pipe(
    v.object({
      actions: v.pipe(
        v.optional(v.array(ActionSchema), []),
        v.description(
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
        ),
      ),
      clipSelector: v.optional(
        v.pipe(
          v.string(),
          v.description('Captures a screenshot of specified CSS element on a web page.'),
          v.metadata({ examples: ['#css-element'] }),
        ),
      ),
      format: v.pipe(
        v.optional(v.picklist(['png', 'jpeg']), 'png'),
        v.description('Sets the Format of output image'),
      ),
      fullPage: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'takes a screenshot of a full web page. It ignores offsetX, offsety, width and height argument values.',
        ),
      ),
      height: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 600),
        v.description('Rectangle height in device independent pixels (dip).'),
      ),
      ignoreHTTPStatusErrCodes: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
          ),
        ),
      ),
      initialCookies: v.pipe(
        v.optional(v.array(InitialCookieSchema), []),
        v.description(
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        ),
      ),
      offsetx: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description('X offset in device independent pixels (dip).'),
      ),
      offsety: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description('Y offset in device independent pixels (dip).'),
      ),
      output: v.pipe(
        v.optional(v.picklist(['buffer', 'file']), 'buffer'),
        v.description(
          'If set to _file_, the resulted screenshot is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, web site screenshot is returned in the response body.',
        ),
      ),
      printBackground: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Print background graphics in the PDF.'),
      ),
      proxy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
          ),
          v.metadata({ examples: ['country-any'] }),
        ),
      ),
      quality: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 80),
        v.description(
          'Sets the Quality of output image. Compression quality from range [0..100] (jpeg only).',
        ),
      ),
      scale: v.pipe(
        v.optional(v.number(), 1),
        v.description('Image scale factor. range [0.1 .. 3]'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The full URL address (including HTTP/HTTPS) of a web page that you want to capture',
        ),
      ),
      waitDelay: v.pipe(
        v.optional(v.number(), 0.5),
        v.description(
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
        ),
      ),
      width: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 800),
        v.description('Rectangle width in device independent pixels (dip).'),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'url2screenshotrequest' }),
)

export type Url2screenshotrequest = v.InferOutput<typeof Url2screenshotrequestSchema>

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
