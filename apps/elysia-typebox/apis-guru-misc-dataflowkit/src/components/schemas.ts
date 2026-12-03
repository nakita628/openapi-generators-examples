import { t } from 'elysia'

export const PaginatorSchema = t.Object(
  {
    nextPageSelector: t.Optional(t.String({ example: '.page-link' })),
    pageNum: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  },
  {
    description:
      "Specify _Next link_ paginator on pages containing a link pointing to the next page. The next page link is extracted from a document by querying href attribute of a given element's CSS selector.",
  },
)

export const ActionSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Object(
        {
          ignoreIfNotPresent: t.Optional(t.Boolean({ example: false })),
          selector: t.Optional(
            t.String({
              example: '#search-form-editbox',
              description: 'Must be a valid CSS Selector',
            }),
          ),
          value: t.Optional(
            t.String({ example: 'web scraper', description: 'The value to input.' }),
          ),
        },
        {
          title: 'input',
          description:
            'Sets the value of an input field as if you had typed it in. You can also set the value of combo boxes, checkboxes, etc., using this action. In these cases, the value must be the value of the selected option, not visible text.',
        },
      ),
      t.Object(
        {
          ignoreIfNotPresent: t.Optional(t.Boolean({ example: false })),
          selector: t.Optional(
            t.String({
              example: '#search-form-editbox',
              description: 'Must be a valid CSS Selector',
            }),
          ),
          value: t.Optional(
            t.String({
              example: 'web scraper',
              description:
                'Sequence of keys to send. Keys can include keystrokes such as ALT+A, ENTER, BACKSPACE, etc.',
            }),
          ),
        },
        {
          title: 'sendKeys',
          description:
            "The Send Keys action simulates real user input of key by key into a given string. It mimics real user behavior, such as the inability to type into invisible or read-only DOM elements. This action is useful for cases where explicit keystroke events are required, like auto-completing combo boxes. Unlike a similar 'input' action, which forces a specified value directly into an input selector, this action does not overwrite existing content.",
        },
      ),
      t.Object(
        {
          ignoreIfNotPresent: t.Optional(
            t.Boolean({
              example: false,
              description:
                'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            }),
          ),
          selector: t.Optional(
            t.String({ example: '.click-me', description: 'Must be a valid CSS Selector' }),
          ),
          skipLastIteration: t.Optional(
            t.Boolean({
              example: true,
              description:
                'It is only used for click action inside a loop only. Skips the last iteration.',
            }),
          ),
        },
        {
          title: 'click',
          description:
            'Clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
        },
      ),
      t.Object(
        {
          ignoreIfNotPresent: t.Optional(
            t.Boolean({
              example: false,
              description:
                'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            }),
          ),
          selector: t.Optional(
            t.String({ example: '.double-click-me', description: 'Must be a valid CSS Selector' }),
          ),
          skipLastIteration: t.Optional(
            t.Boolean({
              example: true,
              description:
                'It is only used for click action inside a loop only. Skips the last iteration.',
            }),
          ),
        },
        {
          title: 'doubleClick',
          description:
            'Double clicks on a target element (such as a link, button, checkbox, or radio button) with specified CSS Selector.',
        },
      ),
      t.Object(
        {
          ignoreIfNotPresent: t.Optional(
            t.Boolean({
              example: false,
              description:
                'This optional parameter is useful when the target element occasionally may not be present in the DOM.',
            }),
          ),
          selector: t.Optional(
            t.String({
              example: '.js-click-me',
              description: 'Must be a valid CSS Selector for the target element.',
            }),
          ),
          skipLastIteration: t.Optional(
            t.Boolean({
              example: true,
              description:
                'It is only used for click action inside a loop only. Skips the last iteration.',
            }),
          ),
        },
        {
          title: 'jsclick',
          description:
            'Click on an element with the specified CSS Selector. JS Click internally invokes a script (Javascript) that clicks the element.',
        },
      ),
      t.Object(
        {
          selector: t.Optional(
            t.String({
              example: '.some-element-inside-form',
              description: 'Must be an any valid CSS Selector inside the parent form to submit.',
            }),
          ),
        },
        {
          title: 'submit',
          description:
            'Submit the specified form. This action is useful for forms without explicit submit buttons, such as single-input Search forms.',
        },
      ),
      t.Object(
        {
          selector: t.Optional(
            t.String({
              example: ':root',
              description: 'Must be a valid CSS Selector for the target element.',
            }),
          ),
        },
        {
          title: 'waitVisible',
          description: 'Wait for the target element to become visible on the page.',
        },
      ),
      t.Object(
        {
          selector: t.Optional(
            t.String({
              example: '#some-element',
              description: 'Must be a valid CSS Selector for the target element.',
            }),
          ),
        },
        {
          title: 'waitNotVisible',
          description: 'Wait for the target element to become invisible on the page.',
        },
      ),
      t.Object(
        {
          waitDelay: t.Optional(
            t.String({ example: '5000', description: 'Wait time (in milliseconds).' }),
          ),
        },
        { title: 'pause', description: 'Wait for the specified amount of time.' },
      ),
      t.Object(
        {
          script: t.Optional(
            t.String({
              example: 'console.log("It works!")',
              description: 'The JavaScript snippet to run',
            }),
          ),
        },
        { title: 'execute', description: "Executes the Javascript passes as 'script' parameter" },
      ),
      t.Object(
        {
          actions: t.Optional(
            t.Array(Self, {
              description: 'list of actions combined in the loop are executed step-by-step',
              default: [],
            }),
          ),
          times: t.Optional(
            t.Number({
              example: 5,
              description:
                "the number of times to execute the wrapped actions within the 'loop .. times' construction.",
            }),
          ),
        },
        {
          title: 'loop .. times',
          description:
            'Loop action combines a set of actions and executes it as many times as specified in the "times" parameter.',
        },
      ),
      t.Object(
        {
          skipLastIteration: t.Optional(
            t.Boolean({
              example: true,
              description: 'It is only used for loop actions only. Skips the last iteration.',
            }),
          ),
        },
        {
          title: 'getcontent',
          description:
            'Sometimes it is necessary to retrieve the HTML content of a web page multiple times in a single request. This action is for that.',
        },
      ),
      t.Object(
        {
          scrollByPixels: t.Optional(
            t.Number({
              example: 650,
              description:
                "Scrolls a web page by the number of pixels specified by 'scrollByPixels' parameter.",
            }),
          ),
          scrollingElementSelector: t.Optional(
            t.String({
              example: '#scroll-panel',
              description: 'Optionally specify here a valid CSS Selector of scrolling element.',
            }),
          ),
          selector: t.Optional(
            t.String({
              example: '.more-button',
              description:
                "Some websites require clicking 'More' button while scrolling a page. Put here 'More' button valid CSS Selector.",
            }),
          ),
          times: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 3,
              description: 'The number of times to scroll down a web page.',
            }),
          ),
        },
        {
          title: 'scroll',
          description:
            "Scroll a page down to load more content, simulating user interaction with infinite scrolled pages. Or specify the element's CSS Selector to click for loading more content.",
        },
      ),
    ],
    { title: 'Action' },
  ),
)

export const InitialCookieSchema = t.Object(
  {
    domain: t.Optional(t.String({ example: '.twitter.com' })),
    expirationDate: t.Optional(t.Number({ example: 1762900726.409761 })),
    hostOnly: t.Optional(t.Boolean({ example: false })),
    httpOnly: t.Optional(t.Boolean({ example: false })),
    id: t.Optional(t.Number({ example: 1 })),
    name: t.Optional(t.String({ example: 'auth_token' })),
    path: t.Optional(t.String({ example: '/' })),
    sameSite: t.Optional(
      t.UnionEnum(['unspecified', 'strict', 'lax', 'no_restriction'], { default: undefined }),
    ),
    secure: t.Optional(t.Boolean({ example: true })),
    session: t.Optional(t.Boolean({ example: true })),
    storeID: t.Optional(t.String({ example: '1' })),
    value: t.Optional(t.String({ example: '46fd9fed1ab8b0b0e231ac3f' })),
  },
  {
    title: 'initialCookie',
    description:
      'InitialCookie structure keep cookies that optionally can be passed to the new fetcher crawl a website that requires a login. Generate Cookies array with EditThisCookie chrome extension.',
  },
)

export const FetchrequestSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(ActionSchema, {
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages. _(Chrome fetcher type only)_',
        default: [],
      }),
    ),
    ignoreHTTPStatusErrCodes: t.Optional(
      t.Boolean({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      }),
    ),
    initialCookies: t.Optional(
      t.Array(InitialCookieSchema, {
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        default: [],
      }),
    ),
    output: t.Optional(
      t.UnionEnum(['buffer', 'file'], {
        description:
          'If set to _file_, the content of downloaded HTML is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, downloaded content is returned in the response body.',
        default: 'buffer',
      }),
    ),
    proxy: t.Optional(
      t.String({
        example: 'country-sk',
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
      }),
    ),
    type: t.UnionEnum(['base', 'chrome'], {
      description:
        'If set to `base`, the Base fetcher is used for downloading web page content. Use `chrome` for fetching content with a Headless chrome browser. If omitted `base` fetcher is used by default.',
      default: undefined,
    }),
    url: t.String({ description: 'Specify URL to download.' }),
    waitDelay: t.Optional(
      t.Number({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load. _(Chrome fetcher type only)_',
      }),
    ),
  },
  {
    example: {
      actions: [{ waitFor: { waitForSelector: ':root' } }],
      output: 'buffer',
      proxy: 'country-any',
      type: 'base',
      url: 'https://ipapi.co/json/',
    },
    title: 'Fetch request',
  },
)

export const FieldSchema = t.Recursive((Self) =>
  t.Object(
    {
      attrs: t.Array(t.UnionEnum(['text', 'href', 'src', 'alt'], { default: undefined }), {
        description:
          'A set of attributes to extract from a Field. Find more information about attributes',
      }),
      details: t.Optional(
        t.Object(
          {
            commonParent: t.Optional(
              t.String({
                example: '.common-block',
                description:
                  'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
              }),
            ),
            fields: t.Array(Self, {
              description:
                'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
            }),
            format: t.UnionEnum(['csv', 'json', 'jsonl', 'excel', 'xml'], {
              title: 'Format',
              description:
                'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
              default: undefined,
            }),
            name: t.String({ description: 'Collection name.' }),
            paginator: t.Optional(PaginatorSchema),
            path: t.Optional(
              t.Boolean({
                title: 'Path',
                description:
                  'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
                default: false,
              }),
            ),
            request: t.Optional(FetchrequestSchema),
          },
          {
            example: {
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
            title: 'Parse request',
          },
        ),
      ),
      filters: t.Optional(
        t.Array(
          t.Union([
            t.Object({
              name: t.Optional(
                t.UnionEnum(
                  ['trim', 'normal', 'uppercase', 'lowercase', 'capitalize', 'concatinate'],
                  { default: undefined },
                ),
              ),
            }),
            t.Object({
              name: t.Optional(t.String({ example: 'regex' })),
              param: t.Optional(t.String({ example: '[\\\\d.]+' })),
            }),
          ]),
          { description: 'Filters are used to pre-processing of text data when extracting.' },
        ),
      ),
      name: t.String({ description: 'Field name is used to aggregate results.' }),
      selector: t.String({
        example: '#cards a',
        description:
          'Selector represents a CSS selector for data extraction within the given block.',
      }),
      type: t.UnionEnum([0, 1, 2], {
        description: 'Selector type. ( 0 - image, 1 - text, 2 - link)',
        default: undefined,
      }),
    },
    { title: 'Field' },
  ),
)

export const ParserequestSchema = t.Object(
  {
    commonParent: t.Optional(
      t.String({
        example: '.common-block',
        description:
          'Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_',
      }),
    ),
    fields: t.Array(FieldSchema, {
      description:
        'Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n',
    }),
    format: t.UnionEnum(['csv', 'json', 'jsonl', 'excel', 'xml'], {
      title: 'Format',
      description:
        'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
      default: undefined,
    }),
    name: t.String({ description: 'Collection name.' }),
    paginator: t.Optional(PaginatorSchema),
    path: t.Optional(
      t.Boolean({
        title: 'Path',
        description:
          'Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.',
        default: false,
      }),
    ),
    request: t.Optional(FetchrequestSchema),
  },
  {
    example: {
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
    title: 'Parse request',
  },
)

export const SerprequestSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(FieldSchema, {
        description:
          'Specify CSS selectors (patterns) used to gather data from Search Engine Result Pages.\n\nReady-to-use payloads for collecting search results from the most popular Search Engines are available. These payloads are customizable, though.\n',
      }),
    ),
    format: t.UnionEnum(['csv', 'json', 'jsonl', 'excel', 'xml'], {
      title: 'Format',
      description:
        'Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.',
      default: undefined,
    }),
    name: t.String({ description: 'Collection name.' }),
    pageNum: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Specify number of pages to crawl.',
        default: 1,
      }),
    ),
    proxy: t.String({
      example: 'country-any',
      description:
        'Always specify proxy for sending SERP requests. Add choosen [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
    }),
    type: t.String({
      example: 'chrome',
      description:
        'For SERP requests you should _always_ use `chrome` type to fetch content with a Headless chrome browser',
    }),
    url: t.String({
      description:
        'url holds the link to a Search Engine to use, and other optional parameters like languages or country.',
    }),
  },
  {
    example: {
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
    title: 'SERP request',
  },
)

export const Url2pdfrequestSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(ActionSchema, {
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
        default: [],
      }),
    ),
    ignoreHTTPStatusErrCodes: t.Optional(
      t.Boolean({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      }),
    ),
    initialCookies: t.Optional(
      t.Array(InitialCookieSchema, {
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        default: [],
      }),
    ),
    landscape: t.Optional(
      t.Boolean({
        description:
          'Paper orientation. Parameter landscape = false means portrait orientation. Set landscape to true for landscape page oriantation.',
        default: false,
      }),
    ),
    marginBottom: t.Optional(
      t.Number({ description: 'Bottom Margin of the PDF (in inches)', default: 0.4 }),
    ),
    marginLeft: t.Optional(
      t.Number({ description: 'Left Margin of the PDF (in inches)', default: 0.4 }),
    ),
    marginRight: t.Optional(
      t.Number({ description: 'Right Margin of the PDF (in inches)', default: 0.4 }),
    ),
    marginTop: t.Optional(
      t.Number({ description: 'Top Margin of the PDF (in inches)', default: 0.4 }),
    ),
    output: t.Optional(
      t.UnionEnum(['buffer', 'file'], {
        description:
          'If set to _file_, the resulted PDF is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, PDF content is returned in the response body.',
        default: 'buffer',
      }),
    ),
    pageRanges: t.Optional(
      t.String({
        example: '1-4, 6, 10-12',
        description:
          'Specify page ranges to convert. Defaults to the empty value, which means convert all pages.',
      }),
    ),
    paperSize: t.Optional(
      t.UnionEnum(['A3', 'A4', 'A5', 'A6', 'Letter', 'Legal', 'Tabloid'], {
        description: 'Page size parameter consists of the most popular page formats.',
        default: 'A4',
      }),
    ),
    printBackground: t.Optional(
      t.Boolean({ description: 'Print background graphics in the PDF.', default: false }),
    ),
    printHeaderFooter: t.Optional(
      t.Boolean({
        description:
          'printHeaderFooter  parameter consists of the date, name of the web page, the page URL, and how many pages the document you are printing.',
        default: false,
      }),
    ),
    proxy: t.Optional(
      t.String({
        example: 'country-any',
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
      }),
    ),
    scale: t.Optional(
      t.Number({
        description:
          'By default, PDF document content is generated according to dimensions of the original web page content. Using the `scale` parameter, you can specify a custom zoom factor from 0.1 to 5.0 of the webpage rendering.',
        default: 1,
      }),
    ),
    url: t.String({
      description:
        'The full URL address (including HTTP/HTTPS) of a web page that you want to save as PDF',
    }),
    waitDelay: t.Optional(
      t.Number({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
        default: 0.5,
      }),
    ),
  },
  {
    example: {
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
    title: 'URL to PDF request',
  },
)

export const Url2screenshotrequestSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(ActionSchema, {
        description:
          'Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.',
        default: [],
      }),
    ),
    clipSelector: t.Optional(
      t.String({
        example: '#css-element',
        description: 'Captures a screenshot of specified CSS element on a web page.',
      }),
    ),
    format: t.Optional(
      t.UnionEnum(['png', 'jpeg'], {
        description: 'Sets the Format of output image',
        default: 'png',
      }),
    ),
    fullPage: t.Optional(
      t.Boolean({
        description:
          'takes a screenshot of a full web page. It ignores offsetX, offsety, width and height argument values.',
        default: false,
      }),
    ),
    height: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Rectangle height in device independent pixels (dip).',
        default: 600,
      }),
    ),
    ignoreHTTPStatusErrCodes: t.Optional(
      t.Boolean({
        description:
          'The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to "false."',
      }),
    ),
    initialCookies: t.Optional(
      t.Array(InitialCookieSchema, {
        description:
          'The "Initial Cookies" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser "EditThisCookie" extension. Copy a cookie array with "EditThisCookie" and paste it into the "Initial cookie" field.',
        default: [],
      }),
    ),
    offsetx: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'X offset in device independent pixels (dip).',
        default: 0,
      }),
    ),
    offsety: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Y offset in device independent pixels (dip).',
        default: 0,
      }),
    ),
    output: t.Optional(
      t.UnionEnum(['buffer', 'file'], {
        description:
          'If set to _file_, the resulted screenshot is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, web site screenshot is returned in the response body.',
        default: 'buffer',
      }),
    ),
    printBackground: t.Optional(
      t.Boolean({ description: 'Print background graphics in the PDF.', default: false }),
    ),
    proxy: t.Optional(
      t.String({
        example: 'country-any',
        description:
          'Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.',
      }),
    ),
    quality: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Sets the Quality of output image. Compression quality from range [0..100] (jpeg only).',
        default: 80,
      }),
    ),
    scale: t.Optional(
      t.Number({ description: 'Image scale factor. range [0.1 .. 3]', default: 1 }),
    ),
    url: t.String({
      description:
        'The full URL address (including HTTP/HTTPS) of a web page that you want to capture',
    }),
    waitDelay: t.Optional(
      t.Number({
        description:
          'Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.',
        default: 0.5,
      }),
    ),
    width: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Rectangle width in device independent pixels (dip).',
        default: 800,
      }),
    ),
  },
  {
    example: {
      format: 'jpeg',
      height: 1080,
      quality: 80,
      scale: 1,
      url: 'https://dataflowkit.com',
      waitDelay: 0.5,
      width: 1920,
    },
    title: 'URL to Screenshot request',
  },
)
