import { Type, type Static } from 'typebox'

export const PaginatorSchema = Type.Object(
  {
    nextPageSelector: Type.Optional(Type.String({ examples: ['.page-link'] })),
    pageNum: Type.Optional(Type.Integer({ examples: [10] })),
  },
  {
    ref: 'Paginator',
    description:
      "Specify _Next link_ paginator on pages containing a link pointing to the next page. The next page link is extracted from a document by querying href attribute of a given element's CSS selector.",
  },
)

export type Paginator = Static<typeof PaginatorSchema>

export const ActionSchema = Type.Cyclic(
  {
    ActionSchema: Type.Union([
      Type.Object(
        {
          ignoreIfNotPresent: Type.Optional(Type.Boolean({ examples: [false] })),
          selector: Type.Optional(
            Type.String({
              description: 'Must be a valid CSS Selector',
              examples: ['#search-form-editbox'],
            }),
          ),
          value: Type.Optional(
            Type.String({ description: 'The value to input.', examples: ['web scraper'] }),
          ),
        },
        {
          description:
            'Sets the value of an input field as if you had typed it in. You can also set the value of combo boxes, checkboxes, etc., using this action. In these cases, the value must be the value of the selected option, not visible text.',
        },
      ),
      Type.Object(
        {
          ignoreIfNotPresent: Type.Optional(Type.Boolean({ examples: [false] })),
          selector: Type.Optional(
            Type.String({
              description: 'Must be a valid CSS Selector',
              examples: ['#search-form-editbox'],
            }),
          ),
          value: Type.Optional(
            Type.String({
              description:
                'Sequence of keys to send. Keys can include keystrokes such as ALT+A, ENTER, BACKSPACE, etc.',
              examples: ['web scraper'],
            }),
          ),
        },
        {
          description:
            "The Send Keys action simulates real user input of key by key into a given string. It mimics real user behavior, such as the inability to type into invisible or read-only DOM elements. This action is useful for cases where explicit keystroke events are required, like auto-completing combo boxes. Unlike a similar 'input' action, which forces a specified value directly into an input selector, this action does not overwrite existing content.",
        },
      ),
      Type.Object(
        {
          ignoreIfNotPresent: Type.Optional(
            Type.Boolean({
              description:
                'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
              examples: [false],
            }),
          ),
          selector: Type.Optional(
            Type.String({ description: 'Must be a valid CSS Selector', examples: ['.click-me'] }),
          ),
          skipLastIteration: Type.Optional(
            Type.Boolean({
              description:
                'It is only used for click action inside a loop only. Skips the last iteration.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'Clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
        },
      ),
      Type.Object(
        {
          ignoreIfNotPresent: Type.Optional(
            Type.Boolean({
              description:
                'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
              examples: [false],
            }),
          ),
          selector: Type.Optional(
            Type.String({
              description: 'Must be a valid CSS Selector',
              examples: ['.double-click-me'],
            }),
          ),
          skipLastIteration: Type.Optional(
            Type.Boolean({
              description:
                'It is only used for click action inside a loop only. Skips the last iteration.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'Double clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
        },
      ),
      Type.Object(
        {
          ignoreIfNotPresent: Type.Optional(
            Type.Boolean({
              description:
                'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
              examples: [false],
            }),
          ),
          selector: Type.Optional(
            Type.String({
              description: 'Must be a valid CSS Selector for the target element.',
              examples: ['.js-click-me'],
            }),
          ),
          skipLastIteration: Type.Optional(
            Type.Boolean({
              description:
                'It is only used for click action inside a loop only. Skips the last iteration.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'Click on an element with the specified CSS Selector. JS Click internally invokes a script (Javascript) that clicks the element.',
        },
      ),
      Type.Object(
        {
          selector: Type.Optional(
            Type.String({
              description: 'Must be an any valid CSS Selector inside the parent form to submit.',
              examples: ['.some-element-inside-form'],
            }),
          ),
        },
        {
          description:
            'Submit the specified form. This action is useful for forms without explicit submit buttons, such as single-input Search forms.',
        },
      ),
      Type.Object(
        {
          selector: Type.Optional(
            Type.String({
              description: 'Must be a valid CSS Selector for the target element.',
              examples: [':root'],
            }),
          ),
        },
        { description: 'Wait for the target element to become visible on the page.' },
      ),
      Type.Object(
        {
          selector: Type.Optional(
            Type.String({
              description: 'Must be a valid CSS Selector for the target element.',
              examples: ['#some-element'],
            }),
          ),
        },
        { description: 'Wait for the target element to become invisible on the page.' },
      ),
      Type.Object(
        {
          waitDelay: Type.Optional(
            Type.String({ description: 'Wait time (in milliseconds).', examples: ['5000'] }),
          ),
        },
        { description: 'Wait for the specified amount of time.' },
      ),
      Type.Object(
        {
          script: Type.Optional(
            Type.String({
              description: 'The JavaScript snippet to run',
              examples: ['console.log("It works!")'],
            }),
          ),
        },
        { description: "Executes the Javascript passes as 'script' parameter" },
      ),
      Type.Object(
        {
          actions: Type.Optional(
            Type.Array(Type.Ref('ActionSchema'), {
              description: 'list of actions combined in the loop are executed step-by-step',
              default: [],
            }),
          ),
          times: Type.Optional(
            Type.Number({
              description:
                "the number of times to execute the wrapped actions within the 'loop .. times' construction.",
              examples: [5],
            }),
          ),
        },
        {
          description:
            'Loop action combines a set of actions and executes it as many times as specified in the "times" parameter.',
        },
      ),
      Type.Object(
        {
          skipLastIteration: Type.Optional(
            Type.Boolean({
              description: 'It is only used for loop actions only. Skips the last iteration.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'Sometimes it is necessary to retrieve the HTML content of a web page multiple times in a single request. This action is for that.',
        },
      ),
      Type.Object(
        {
          scrollByPixels: Type.Optional(
            Type.Number({
              description:
                "Scrolls a web page by the number of pixels specified by 'scrollByPixels' parameter.",
              examples: [650],
            }),
          ),
          scrollingElementSelector: Type.Optional(
            Type.String({
              description: 'Optionally specify here a valid CSS Selector of scrolling element.',
              examples: ['#scroll-panel'],
            }),
          ),
          selector: Type.Optional(
            Type.String({
              description:
                "Some websites require clicking 'More' button while scrolling a page. Put here 'More' button valid CSS Selector.",
              examples: ['.more-button'],
            }),
          ),
          times: Type.Optional(
            Type.Integer({
              description: 'The number of times to scroll down a web page.',
              examples: [3],
            }),
          ),
        },
        {
          description:
            "Scroll a page down to load more content, simulating user interaction with infinite scrolled pages. Or specify the element's CSS Selector to click for loading more content.",
        },
      ),
    ]),
  },
  'ActionSchema',
  { ref: 'action' },
)

export type Action = Static<typeof ActionSchema>

export const InitialCookieSchema = Type.Object(
  {
    domain: Type.Optional(Type.String({ examples: ['.twitter.com'] })),
    expirationDate: Type.Optional(Type.Number({ examples: [1762900726.409761] })),
    hostOnly: Type.Optional(Type.Boolean({ examples: [false] })),
    httpOnly: Type.Optional(Type.Boolean({ examples: [false] })),
    id: Type.Optional(Type.Number({ examples: [1] })),
    name: Type.Optional(Type.String({ examples: ['auth_token'] })),
    path: Type.Optional(Type.String({ examples: ['/'] })),
    sameSite: Type.Optional(
      Type.Union([
        Type.Literal('unspecified'),
        Type.Literal('strict'),
        Type.Literal('lax'),
        Type.Literal('no_restriction'),
      ]),
    ),
    secure: Type.Optional(Type.Boolean({ examples: [true] })),
    session: Type.Optional(Type.Boolean({ examples: [true] })),
    storeID: Type.Optional(Type.String({ examples: ['1'] })),
    value: Type.Optional(Type.String({ examples: ['46fd9fed1ab8b0b0e231ac3f'] })),
  },
  {
    ref: 'initialCookie',
    description:
      'InitialCookie structure keep cookies that optionally can be passed to the new fetcher crawl a website that requires a login. Generate Cookies array with EditThisCookie chrome extension.',
  },
)

export type InitialCookie = Static<typeof InitialCookieSchema>

export const FetchrequestSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(ActionSchema, {
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages. _(Chrome fetcher type only)_',
        default: [],
      }),
    ),
    ignoreHTTPStatusErrCodes: Type.Optional(
      Type.Boolean({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      }),
    ),
    initialCookies: Type.Optional(
      Type.Array(InitialCookieSchema, {
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        default: [],
      }),
    ),
    output: Type.Optional(
      Type.Union([Type.Literal('buffer'), Type.Literal('file')], {
        description:
          'If set to _file_, the content of downloaded HTML is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, downloaded content is returned in the response body.',
        default: 'buffer',
      }),
    ),
    proxy: Type.Optional(
      Type.String({
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
        examples: ['country-sk'],
      }),
    ),
    type: Type.Union([Type.Literal('base'), Type.Literal('chrome')], {
      description:
        'If set to `base`, the Base fetcher is used for downloading web page content. Use `chrome` for fetching content with a Headless chrome browser. If omitted `base` fetcher is used by default.',
    }),
    url: Type.String({ description: 'Specify URL to download.' }),
    waitDelay: Type.Optional(
      Type.Number({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load. _(Chrome fetcher type only)_',
      }),
    ),
  },
  {
    ref: 'fetchrequest',
    examples: [
      {
        actions: [{ waitFor: { waitForSelector: ':root' } }],
        output: 'buffer',
        proxy: 'country-any',
        type: 'base',
        url: 'https://ipapi.co/json/',
      },
    ],
  },
)

export type Fetchrequest = Static<typeof FetchrequestSchema>

export const FieldSchema = Type.Cyclic(
  {
    ParserequestSchema: Type.Object(
      {
        commonParent: Type.Optional(
          Type.String({
            description:
              'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
            examples: ['.common-block'],
          }),
        ),
        fields: Type.Array(Type.Ref('FieldSchema'), {
          description:
            'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
        }),
        format: Type.Union(
          [
            Type.Literal('csv'),
            Type.Literal('json'),
            Type.Literal('jsonl'),
            Type.Literal('excel'),
            Type.Literal('xml'),
          ],
          {
            description:
              'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
          },
        ),
        name: Type.String({ description: 'Collection name.' }),
        paginator: Type.Optional(PaginatorSchema),
        path: Type.Optional(
          Type.Boolean({
            description:
              'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
            default: false,
          }),
        ),
        request: Type.Optional(FetchrequestSchema),
        proxy: Type.Unknown(),
        type: Type.Unknown(),
        url: Type.Unknown(),
      },
      {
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
      },
    ),
    FieldSchema: Type.Object({
      attrs: Type.Array(
        Type.Union([
          Type.Literal('text'),
          Type.Literal('href'),
          Type.Literal('src'),
          Type.Literal('alt'),
        ]),
        {
          description:
            'A set of attributes to extract from a Field. Find more information about attributes',
        },
      ),
      details: Type.Optional(Type.Ref('ParserequestSchema')),
      filters: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Object({
              name: Type.Optional(
                Type.Union([
                  Type.Literal('trim'),
                  Type.Literal('normal'),
                  Type.Literal('uppercase'),
                  Type.Literal('lowercase'),
                  Type.Literal('capitalize'),
                  Type.Literal('concatinate'),
                ]),
              ),
            }),
            Type.Object({
              name: Type.Optional(Type.String({ examples: ['regex'] })),
              param: Type.Optional(Type.String({ examples: ['[\\\\d.]+'] })),
            }),
          ]),
          { description: 'Filters are used to pre-processing of text data when extracting.' },
        ),
      ),
      name: Type.String({ description: 'Field name is used to aggregate results.' }),
      selector: Type.String({
        description:
          'Selector represents a CSS selector for data extraction within the given block.',
        examples: ['#cards a'],
      }),
      type: Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description: 'Selector type. ( 0 - image, 1 - text, 2 - link)',
      }),
    }),
  },
  'FieldSchema',
  { ref: 'field' },
)

export type Field = Static<typeof FieldSchema>

export const ParserequestSchema = Type.Cyclic(
  {
    FieldSchema: Type.Object({
      attrs: Type.Array(
        Type.Union([
          Type.Literal('text'),
          Type.Literal('href'),
          Type.Literal('src'),
          Type.Literal('alt'),
        ]),
        {
          description:
            'A set of attributes to extract from a Field. Find more information about attributes',
        },
      ),
      details: Type.Optional(Type.Ref('ParserequestSchema')),
      filters: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Object({
              name: Type.Optional(
                Type.Union([
                  Type.Literal('trim'),
                  Type.Literal('normal'),
                  Type.Literal('uppercase'),
                  Type.Literal('lowercase'),
                  Type.Literal('capitalize'),
                  Type.Literal('concatinate'),
                ]),
              ),
            }),
            Type.Object({
              name: Type.Optional(Type.String({ examples: ['regex'] })),
              param: Type.Optional(Type.String({ examples: ['[\\\\d.]+'] })),
            }),
          ]),
          { description: 'Filters are used to pre-processing of text data when extracting.' },
        ),
      ),
      name: Type.String({ description: 'Field name is used to aggregate results.' }),
      selector: Type.String({
        description:
          'Selector represents a CSS selector for data extraction within the given block.',
        examples: ['#cards a'],
      }),
      type: Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description: 'Selector type. ( 0 - image, 1 - text, 2 - link)',
      }),
    }),
    ParserequestSchema: Type.Object(
      {
        commonParent: Type.Optional(
          Type.String({
            description:
              'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
            examples: ['.common-block'],
          }),
        ),
        fields: Type.Array(Type.Ref('FieldSchema'), {
          description:
            'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
        }),
        format: Type.Union(
          [
            Type.Literal('csv'),
            Type.Literal('json'),
            Type.Literal('jsonl'),
            Type.Literal('excel'),
            Type.Literal('xml'),
          ],
          {
            description:
              'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
          },
        ),
        name: Type.String({ description: 'Collection name.' }),
        paginator: Type.Optional(PaginatorSchema),
        path: Type.Optional(
          Type.Boolean({
            description:
              'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
            default: false,
          }),
        ),
        request: Type.Optional(FetchrequestSchema),
        proxy: Type.Unknown(),
        type: Type.Unknown(),
        url: Type.Unknown(),
      },
      {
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
      },
    ),
  },
  'ParserequestSchema',
  { ref: 'parserequest' },
)

export type Parserequest = Static<typeof ParserequestSchema>

export const SerprequestSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(FieldSchema, {
        description:
          'Specify CSS selectors (patterns) used to gather data from Search Engine Result Pages.\n\nReady-to-use payloads for collecting search results from the most popular Search Engines are available. These payloads are customizable, though.\n',
      }),
    ),
    format: Type.Union(
      [
        Type.Literal('csv'),
        Type.Literal('json'),
        Type.Literal('jsonl'),
        Type.Literal('excel'),
        Type.Literal('xml'),
      ],
      {
        description:
          'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
      },
    ),
    name: Type.String({ description: 'Collection name.' }),
    pageNum: Type.Optional(
      Type.Integer({ description: 'Specify number of pages to crawl.', default: 1 }),
    ),
    proxy: Type.String({
      description:
        'Always specify proxy for sending SERP requests. Add choosen [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
      examples: ['country-any'],
    }),
    type: Type.String({
      description:
        'For SERP requests you should _always_ use `chrome` type to fetch content with a Headless chrome browser',
      examples: ['chrome'],
    }),
    url: Type.String({
      description:
        'url holds the link to a Search Engine to use, and other optional parameters like languages or country.',
    }),
  },
  {
    ref: 'serprequest',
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
  },
)

export type Serprequest = Static<typeof SerprequestSchema>

export const Url2pdfrequestSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(ActionSchema, {
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
        default: [],
      }),
    ),
    ignoreHTTPStatusErrCodes: Type.Optional(
      Type.Boolean({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      }),
    ),
    initialCookies: Type.Optional(
      Type.Array(InitialCookieSchema, {
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        default: [],
      }),
    ),
    landscape: Type.Optional(
      Type.Boolean({
        description:
          'Paper orientation. Parameter landscape = false means portrait orientation. Set landscape to true for landscape page oriantation.',
        default: false,
      }),
    ),
    marginBottom: Type.Optional(
      Type.Number({ description: 'Bottom Margin of the PDF (in inches)', default: 0.4 }),
    ),
    marginLeft: Type.Optional(
      Type.Number({ description: 'Left Margin of the PDF (in inches)', default: 0.4 }),
    ),
    marginRight: Type.Optional(
      Type.Number({ description: 'Right Margin of the PDF (in inches)', default: 0.4 }),
    ),
    marginTop: Type.Optional(
      Type.Number({ description: 'Top Margin of the PDF (in inches)', default: 0.4 }),
    ),
    output: Type.Optional(
      Type.Union([Type.Literal('buffer'), Type.Literal('file')], {
        description:
          'If set to _file_, the resulted PDF is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, PDF content is returned in the response body.',
        default: 'buffer',
      }),
    ),
    pageRanges: Type.Optional(
      Type.String({
        description:
          'Specify page ranges to convert. Defaults to the empty value, which means convert all pages.',
        examples: ['1-4, 6, 10-12'],
      }),
    ),
    paperSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('A3'),
          Type.Literal('A4'),
          Type.Literal('A5'),
          Type.Literal('A6'),
          Type.Literal('Letter'),
          Type.Literal('Legal'),
          Type.Literal('Tabloid'),
        ],
        {
          description: 'Page size parameter consists of the most popular page formats.',
          default: 'A4',
        },
      ),
    ),
    printBackground: Type.Optional(
      Type.Boolean({ description: 'Print background graphics in the PDF.', default: false }),
    ),
    printHeaderFooter: Type.Optional(
      Type.Boolean({
        description:
          'printHeaderFooter  parameter consists of the date, name of the web page, the page URL, and how many pages the document you are printing.',
        default: false,
      }),
    ),
    proxy: Type.Optional(
      Type.String({
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
        examples: ['country-any'],
      }),
    ),
    scale: Type.Optional(
      Type.Number({
        description:
          'By default, PDF document content is generated according to dimensions of the original web page content. Using the `scale` parameter, you can specify a custom zoom factor from 0.1 to 5.0 of the webpage rendering.',
        default: 1,
      }),
    ),
    url: Type.String({
      description:
        'The full URL address (including HTTP/HTTPS) of a web page that you want to save as PDF',
    }),
    waitDelay: Type.Optional(
      Type.Number({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
        default: 0.5,
      }),
    ),
  },
  {
    ref: 'url2pdfrequest',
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
  },
)

export type Url2pdfrequest = Static<typeof Url2pdfrequestSchema>

export const Url2screenshotrequestSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(ActionSchema, {
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
        default: [],
      }),
    ),
    clipSelector: Type.Optional(
      Type.String({
        description: 'Captures a screenshot of specified CSS element on a web page.',
        examples: ['#css-element'],
      }),
    ),
    format: Type.Optional(
      Type.Union([Type.Literal('png'), Type.Literal('jpeg')], {
        description: 'Sets the Format of output image',
        default: 'png',
      }),
    ),
    fullPage: Type.Optional(
      Type.Boolean({
        description:
          'takes a screenshot of a full web page. It ignores offsetX, offsety, width and height argument values.',
        default: false,
      }),
    ),
    height: Type.Optional(
      Type.Integer({
        description: 'Rectangle height in device independent pixels (dip).',
        default: 600,
      }),
    ),
    ignoreHTTPStatusErrCodes: Type.Optional(
      Type.Boolean({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      }),
    ),
    initialCookies: Type.Optional(
      Type.Array(InitialCookieSchema, {
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        default: [],
      }),
    ),
    offsetx: Type.Optional(
      Type.Integer({ description: 'X offset in device independent pixels (dip).', default: 0 }),
    ),
    offsety: Type.Optional(
      Type.Integer({ description: 'Y offset in device independent pixels (dip).', default: 0 }),
    ),
    output: Type.Optional(
      Type.Union([Type.Literal('buffer'), Type.Literal('file')], {
        description:
          'If set to _file_, the resulted screenshot is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, web site screenshot is returned in the response body.',
        default: 'buffer',
      }),
    ),
    printBackground: Type.Optional(
      Type.Boolean({ description: 'Print background graphics in the PDF.', default: false }),
    ),
    proxy: Type.Optional(
      Type.String({
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
        examples: ['country-any'],
      }),
    ),
    quality: Type.Optional(
      Type.Integer({
        description:
          'Sets the Quality of output image. Compression quality from range [0..100] (jpeg only).',
        default: 80,
      }),
    ),
    scale: Type.Optional(
      Type.Number({ description: 'Image scale factor. range [0.1 .. 3]', default: 1 }),
    ),
    url: Type.String({
      description:
        'The full URL address (including HTTP/HTTPS) of a web page that you want to capture',
    }),
    waitDelay: Type.Optional(
      Type.Number({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
        default: 0.5,
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        description: 'Rectangle width in device independent pixels (dip).',
        default: 800,
      }),
    ),
  },
  {
    ref: 'url2screenshotrequest',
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
  },
)

export type Url2screenshotrequest = Static<typeof Url2screenshotrequestSchema>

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
