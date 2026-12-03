import { t } from 'elysia'

export const PromotionSchema = t.Object(
  {
    bodyLines: t.Optional(
      t.Array(
        t.Object(
          {
            htmlTitle: t.Optional(
              t.String({ description: "The block object's text in HTML, if it has text." }),
            ),
            link: t.Optional(
              t.String({
                description: "The anchor text of the block object's link, if it has a link.",
              }),
            ),
            title: t.Optional(
              t.String({ description: "The block object's text, if it has text." }),
            ),
            url: t.Optional(
              t.String({ description: "The URL of the block object's link, if it has one." }),
            ),
          },
          { description: 'Block object belonging to a promotion.' },
        ),
        { description: 'An array of block objects for this promotion.' },
      ),
    ),
    displayLink: t.Optional(
      t.String({
        description: "An abridged version of this search's result URL, e.g. www.example.com.",
      }),
    ),
    htmlTitle: t.Optional(t.String({ description: 'The title of the promotion, in HTML.' })),
    image: t.Optional(
      t.Object(
        {
          height: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Image height in pixels.',
            }),
          ),
          source: t.Optional(
            t.String({ description: 'URL of the image for this promotion link.' }),
          ),
          width: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Image width in pixels.',
            }),
          ),
        },
        { description: 'Image belonging to a promotion.' },
      ),
    ),
    link: t.Optional(t.String({ description: 'The URL of the promotion.' })),
    title: t.Optional(t.String({ description: 'The title of the promotion.' })),
  },
  { description: 'Promotion result.' },
)

export const ResultSchema = t.Object(
  {
    cacheId: t.Optional(
      t.String({
        description: "Indicates the ID of Google's cached version of the search result.",
      }),
    ),
    displayLink: t.Optional(
      t.String({
        description: 'An abridged version of this search result’s URL, e.g. www.example.com.',
      }),
    ),
    fileFormat: t.Optional(t.String({ description: 'The file format of the search result.' })),
    formattedUrl: t.Optional(
      t.String({ description: 'The URL displayed after the snippet for each search result.' }),
    ),
    htmlFormattedUrl: t.Optional(
      t.String({
        description: 'The HTML-formatted URL displayed after the snippet for each search result.',
      }),
    ),
    htmlSnippet: t.Optional(
      t.String({ description: 'The snippet of the search result, in HTML.' }),
    ),
    htmlTitle: t.Optional(t.String({ description: 'The title of the search result, in HTML.' })),
    image: t.Optional(
      t.Object(
        {
          byteSize: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'The size of the image, in bytes.',
            }),
          ),
          contextLink: t.Optional(
            t.String({ description: 'A URL pointing to the webpage hosting the image.' }),
          ),
          height: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'The height of the image, in pixels.',
            }),
          ),
          thumbnailHeight: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'The height of the thumbnail image, in pixels.',
            }),
          ),
          thumbnailLink: t.Optional(t.String({ description: 'A URL to the thumbnail image.' })),
          thumbnailWidth: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'The width of the thumbnail image, in pixels.',
            }),
          ),
          width: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'The width of the image, in pixels.',
            }),
          ),
        },
        { description: 'Image belonging to a custom search result.' },
      ),
    ),
    kind: t.Optional(
      t.String({
        description:
          'A unique identifier for the type of current object. For this API, it is `customsearch#result.`',
      }),
    ),
    labels: t.Optional(
      t.Array(
        t.Object(
          {
            displayName: t.Optional(
              t.String({
                description:
                  'The display name of a refinement label. This is the name you should display in your user interface.',
              }),
            ),
            label_with_op: t.Optional(
              t.String({
                description: 'Refinement label and the associated refinement operation.',
              }),
            ),
            name: t.Optional(
              t.String({
                description:
                  "The name of a refinement label, which you can use to refine searches. Don't display this in your user interface; instead, use displayName.",
              }),
            ),
          },
          { description: 'Refinement label associated with a custom search result.' },
        ),
        { description: 'Encapsulates all information about refinement labels.' },
      ),
    ),
    link: t.Optional(
      t.String({
        description:
          'The full URL to which the search result is pointing, e.g. http://www.example.com/foo/bar.',
      }),
    ),
    mime: t.Optional(t.String({ description: 'The MIME type of the search result.' })),
    pagemap: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Contains [PageMap](https://developers.google.com/custom-search/docs/structured_data#pagemaps) information for this search result.',
      }),
    ),
    snippet: t.Optional(
      t.String({ description: 'The snippet of the search result, in plain text.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the search result, in plain text.' })),
  },
  { description: 'A custom search result.' },
)

export const SearchSchema = t.Object(
  {
    context: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Metadata and refinements associated with the given search engine, including: * The name of the search engine that was used for the query. * A set of [facet objects](https://developers.google.com/custom-search/docs/refinements#create) (refinements) you can use for refining a search.',
      }),
    ),
    items: t.Optional(
      t.Array(ResultSchema, { description: 'The current set of custom search results.' }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Unique identifier for the type of current object. For this API, it is customsearch#search.',
      }),
    ),
    promotions: t.Optional(
      t.Array(PromotionSchema, {
        description:
          "The set of [promotions](https://developers.google.com/custom-search/docs/promotions). Present only if the custom search engine's configuration files define any promotions for the given query.",
      }),
    ),
    queries: t.Optional(
      t.Object(
        {
          nextPage: t.Optional(
            t.Array(
              t.Object(
                {
                  count: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'Number of search results returned in this set.',
                    }),
                  ),
                  cr: t.Optional(
                    t.String({
                      description:
                        "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                    }),
                  ),
                  cx: t.Optional(
                    t.String({
                      description:
                        'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                    }),
                  ),
                  dateRestrict: t.Optional(
                    t.String({
                      description:
                        'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                    }),
                  ),
                  disableCnTwTranslation: t.Optional(
                    t.String({
                      description:
                        'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                    }),
                  ),
                  exactTerms: t.Optional(
                    t.String({
                      description:
                        'Identifies a phrase that all documents in the search results must contain.',
                    }),
                  ),
                  excludeTerms: t.Optional(
                    t.String({
                      description:
                        'Identifies a word or phrase that should not appear in any documents in the search results.',
                    }),
                  ),
                  fileType: t.Optional(
                    t.String({
                      description:
                        "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                    }),
                  ),
                  filter: t.Optional(
                    t.String({
                      description:
                        "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                    }),
                  ),
                  gl: t.Optional(
                    t.String({
                      description:
                        'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                    }),
                  ),
                  googleHost: t.Optional(
                    t.String({
                      description:
                        'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                    }),
                  ),
                  highRange: t.Optional(
                    t.String({
                      description:
                        'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  hl: t.Optional(
                    t.String({
                      description:
                        'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                    }),
                  ),
                  hq: t.Optional(
                    t.String({
                      description:
                        'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                    }),
                  ),
                  imgColorType: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                    }),
                  ),
                  imgDominantColor: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                    }),
                  ),
                  imgSize: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                    }),
                  ),
                  imgType: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                    }),
                  ),
                  inputEncoding: t.Optional(
                    t.String({
                      description: 'The character encoding supported for search requests.',
                    }),
                  ),
                  language: t.Optional(
                    t.String({ description: 'The language of the search results.' }),
                  ),
                  linkSite: t.Optional(
                    t.String({
                      description:
                        'Specifies that all results should contain a link to a specific URL.',
                    }),
                  ),
                  lowRange: t.Optional(
                    t.String({
                      description:
                        'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  orTerms: t.Optional(
                    t.String({
                      description:
                        'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                    }),
                  ),
                  outputEncoding: t.Optional(
                    t.String({
                      description: 'The character encoding supported for search results.',
                    }),
                  ),
                  relatedSite: t.Optional(
                    t.String({
                      description:
                        'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                    }),
                  ),
                  rights: t.Optional(
                    t.String({
                      description:
                        'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                    }),
                  ),
                  safe: t.Optional(
                    t.String({
                      description:
                        'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                    }),
                  ),
                  searchTerms: t.Optional(
                    t.String({ description: 'The search terms entered by the user.' }),
                  ),
                  searchType: t.Optional(
                    t.String({
                      description:
                        'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                    }),
                  ),
                  siteSearch: t.Optional(
                    t.String({ description: 'Restricts results to URLs from a specified site.' }),
                  ),
                  siteSearchFilter: t.Optional(
                    t.String({
                      description:
                        'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                    }),
                  ),
                  sort: t.Optional(
                    t.String({
                      description:
                        'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                    }),
                  ),
                  startIndex: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                    }),
                  ),
                  startPage: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The page number of this set of results, where the page length is set by the `count` property.',
                    }),
                  ),
                  title: t.Optional(t.String({ description: 'A description of the query.' })),
                  totalResults: t.Optional(
                    t.String({
                      description: 'Estimated number of total search results. May not be accurate.',
                    }),
                  ),
                },
                { description: 'Custom search request metadata.' },
              ),
              { description: 'Metadata representing the next page of results, if applicable.' },
            ),
          ),
          previousPage: t.Optional(
            t.Array(
              t.Object(
                {
                  count: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'Number of search results returned in this set.',
                    }),
                  ),
                  cr: t.Optional(
                    t.String({
                      description:
                        "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                    }),
                  ),
                  cx: t.Optional(
                    t.String({
                      description:
                        'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                    }),
                  ),
                  dateRestrict: t.Optional(
                    t.String({
                      description:
                        'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                    }),
                  ),
                  disableCnTwTranslation: t.Optional(
                    t.String({
                      description:
                        'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                    }),
                  ),
                  exactTerms: t.Optional(
                    t.String({
                      description:
                        'Identifies a phrase that all documents in the search results must contain.',
                    }),
                  ),
                  excludeTerms: t.Optional(
                    t.String({
                      description:
                        'Identifies a word or phrase that should not appear in any documents in the search results.',
                    }),
                  ),
                  fileType: t.Optional(
                    t.String({
                      description:
                        "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                    }),
                  ),
                  filter: t.Optional(
                    t.String({
                      description:
                        "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                    }),
                  ),
                  gl: t.Optional(
                    t.String({
                      description:
                        'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                    }),
                  ),
                  googleHost: t.Optional(
                    t.String({
                      description:
                        'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                    }),
                  ),
                  highRange: t.Optional(
                    t.String({
                      description:
                        'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  hl: t.Optional(
                    t.String({
                      description:
                        'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                    }),
                  ),
                  hq: t.Optional(
                    t.String({
                      description:
                        'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                    }),
                  ),
                  imgColorType: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                    }),
                  ),
                  imgDominantColor: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                    }),
                  ),
                  imgSize: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                    }),
                  ),
                  imgType: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                    }),
                  ),
                  inputEncoding: t.Optional(
                    t.String({
                      description: 'The character encoding supported for search requests.',
                    }),
                  ),
                  language: t.Optional(
                    t.String({ description: 'The language of the search results.' }),
                  ),
                  linkSite: t.Optional(
                    t.String({
                      description:
                        'Specifies that all results should contain a link to a specific URL.',
                    }),
                  ),
                  lowRange: t.Optional(
                    t.String({
                      description:
                        'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  orTerms: t.Optional(
                    t.String({
                      description:
                        'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                    }),
                  ),
                  outputEncoding: t.Optional(
                    t.String({
                      description: 'The character encoding supported for search results.',
                    }),
                  ),
                  relatedSite: t.Optional(
                    t.String({
                      description:
                        'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                    }),
                  ),
                  rights: t.Optional(
                    t.String({
                      description:
                        'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                    }),
                  ),
                  safe: t.Optional(
                    t.String({
                      description:
                        'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                    }),
                  ),
                  searchTerms: t.Optional(
                    t.String({ description: 'The search terms entered by the user.' }),
                  ),
                  searchType: t.Optional(
                    t.String({
                      description:
                        'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                    }),
                  ),
                  siteSearch: t.Optional(
                    t.String({ description: 'Restricts results to URLs from a specified site.' }),
                  ),
                  siteSearchFilter: t.Optional(
                    t.String({
                      description:
                        'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                    }),
                  ),
                  sort: t.Optional(
                    t.String({
                      description:
                        'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                    }),
                  ),
                  startIndex: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                    }),
                  ),
                  startPage: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The page number of this set of results, where the page length is set by the `count` property.',
                    }),
                  ),
                  title: t.Optional(t.String({ description: 'A description of the query.' })),
                  totalResults: t.Optional(
                    t.String({
                      description: 'Estimated number of total search results. May not be accurate.',
                    }),
                  ),
                },
                { description: 'Custom search request metadata.' },
              ),
              { description: 'Metadata representing the previous page of results, if applicable.' },
            ),
          ),
          request: t.Optional(
            t.Array(
              t.Object(
                {
                  count: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description: 'Number of search results returned in this set.',
                    }),
                  ),
                  cr: t.Optional(
                    t.String({
                      description:
                        "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                    }),
                  ),
                  cx: t.Optional(
                    t.String({
                      description:
                        'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                    }),
                  ),
                  dateRestrict: t.Optional(
                    t.String({
                      description:
                        'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                    }),
                  ),
                  disableCnTwTranslation: t.Optional(
                    t.String({
                      description:
                        'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                    }),
                  ),
                  exactTerms: t.Optional(
                    t.String({
                      description:
                        'Identifies a phrase that all documents in the search results must contain.',
                    }),
                  ),
                  excludeTerms: t.Optional(
                    t.String({
                      description:
                        'Identifies a word or phrase that should not appear in any documents in the search results.',
                    }),
                  ),
                  fileType: t.Optional(
                    t.String({
                      description:
                        "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                    }),
                  ),
                  filter: t.Optional(
                    t.String({
                      description:
                        "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                    }),
                  ),
                  gl: t.Optional(
                    t.String({
                      description:
                        'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                    }),
                  ),
                  googleHost: t.Optional(
                    t.String({
                      description:
                        'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                    }),
                  ),
                  highRange: t.Optional(
                    t.String({
                      description:
                        'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  hl: t.Optional(
                    t.String({
                      description:
                        'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                    }),
                  ),
                  hq: t.Optional(
                    t.String({
                      description:
                        'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                    }),
                  ),
                  imgColorType: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                    }),
                  ),
                  imgDominantColor: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                    }),
                  ),
                  imgSize: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                    }),
                  ),
                  imgType: t.Optional(
                    t.String({
                      description:
                        'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                    }),
                  ),
                  inputEncoding: t.Optional(
                    t.String({
                      description: 'The character encoding supported for search requests.',
                    }),
                  ),
                  language: t.Optional(
                    t.String({ description: 'The language of the search results.' }),
                  ),
                  linkSite: t.Optional(
                    t.String({
                      description:
                        'Specifies that all results should contain a link to a specific URL.',
                    }),
                  ),
                  lowRange: t.Optional(
                    t.String({
                      description:
                        'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  orTerms: t.Optional(
                    t.String({
                      description:
                        'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                    }),
                  ),
                  outputEncoding: t.Optional(
                    t.String({
                      description: 'The character encoding supported for search results.',
                    }),
                  ),
                  relatedSite: t.Optional(
                    t.String({
                      description:
                        'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                    }),
                  ),
                  rights: t.Optional(
                    t.String({
                      description:
                        'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                    }),
                  ),
                  safe: t.Optional(
                    t.String({
                      description:
                        'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                    }),
                  ),
                  searchTerms: t.Optional(
                    t.String({ description: 'The search terms entered by the user.' }),
                  ),
                  searchType: t.Optional(
                    t.String({
                      description:
                        'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                    }),
                  ),
                  siteSearch: t.Optional(
                    t.String({ description: 'Restricts results to URLs from a specified site.' }),
                  ),
                  siteSearchFilter: t.Optional(
                    t.String({
                      description:
                        'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                    }),
                  ),
                  sort: t.Optional(
                    t.String({
                      description:
                        'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                    }),
                  ),
                  startIndex: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                    }),
                  ),
                  startPage: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      description:
                        'The page number of this set of results, where the page length is set by the `count` property.',
                    }),
                  ),
                  title: t.Optional(t.String({ description: 'A description of the query.' })),
                  totalResults: t.Optional(
                    t.String({
                      description: 'Estimated number of total search results. May not be accurate.',
                    }),
                  ),
                },
                { description: 'Custom search request metadata.' },
              ),
              { description: 'Metadata representing the current request.' },
            ),
          ),
        },
        { description: 'Query metadata for the previous, current, and next pages of results.' },
      ),
    ),
    searchInformation: t.Optional(
      t.Object(
        {
          formattedSearchTime: t.Optional(
            t.String({
              description:
                'The time taken for the server to return search results, formatted according to locale style.',
            }),
          ),
          formattedTotalResults: t.Optional(
            t.String({
              description:
                'The total number of search results, formatted according to locale style.',
            }),
          ),
          searchTime: t.Optional(
            t.Number({
              format: 'double',
              description: 'The time taken for the server to return search results.',
            }),
          ),
          totalResults: t.Optional(
            t.String({ description: 'The total number of search results returned by the query.' }),
          ),
        },
        { description: 'Metadata about a search operation.' },
      ),
    ),
    spelling: t.Optional(
      t.Object(
        {
          correctedQuery: t.Optional(t.String({ description: 'The corrected query.' })),
          htmlCorrectedQuery: t.Optional(
            t.String({ description: 'The corrected query, formatted in HTML.' }),
          ),
        },
        { description: 'Spell correction information for a query.' },
      ),
    ),
    url: t.Optional(
      t.Object(
        {
          template: t.Optional(
            t.String({
              description:
                'The actual [OpenSearch template](http://www.opensearch.org/specifications/opensearch/1.1#opensearch_url_template_syntax) for this API.',
            }),
          ),
          type: t.Optional(
            t.String({
              description:
                'The MIME type of the OpenSearch URL template for the Custom Search JSON API.',
            }),
          ),
        },
        { description: 'OpenSearch template and URL.' },
      ),
    ),
  },
  { description: 'Response to a custom search request.' },
)
