import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PromotionSchema = type({
  'bodyLines?': type(
    type({
      'htmlTitle?': type('string').describe("The block object's text in HTML, if it has text."),
      'link?': type('string').describe(
        "The anchor text of the block object's link, if it has a link.",
      ),
      'title?': type('string').describe("The block object's text, if it has text."),
      'url?': type('string').describe("The URL of the block object's link, if it has one."),
    }).describe('Block object belonging to a promotion.'),
  )
    .array()
    .describe('An array of block objects for this promotion.'),
  'displayLink?': type('string').describe(
    "An abridged version of this search's result URL, e.g. www.example.com.",
  ),
  'htmlTitle?': type('string').describe('The title of the promotion, in HTML.'),
  'image?': type({
    'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Image height in pixels.',
    ),
    'source?': type('string').describe('URL of the image for this promotion link.'),
    'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Image width in pixels.',
    ),
  }).describe('Image belonging to a promotion.'),
  'link?': type('string').describe('The URL of the promotion.'),
  'title?': type('string').describe('The title of the promotion.'),
}).describe('Promotion result.')

export type Promotion = typeof PromotionSchema.infer

export const ResultSchema = type({
  'cacheId?': type('string').describe(
    "Indicates the ID of Google's cached version of the search result.",
  ),
  'displayLink?': type('string').describe(
    'An abridged version of this search result’s URL, e.g. www.example.com.',
  ),
  'fileFormat?': type('string').describe('The file format of the search result.'),
  'formattedUrl?': type('string').describe(
    'The URL displayed after the snippet for each search result.',
  ),
  'htmlFormattedUrl?': type('string').describe(
    'The HTML-formatted URL displayed after the snippet for each search result.',
  ),
  'htmlSnippet?': type('string').describe('The snippet of the search result, in HTML.'),
  'htmlTitle?': type('string').describe('The title of the search result, in HTML.'),
  'image?': type({
    'byteSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The size of the image, in bytes.',
    ),
    'contextLink?': type('string').describe('A URL pointing to the webpage hosting the image.'),
    'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The height of the image, in pixels.',
    ),
    'thumbnailHeight?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The height of the thumbnail image, in pixels.'),
    'thumbnailLink?': type('string').describe('A URL to the thumbnail image.'),
    'thumbnailWidth?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The width of the thumbnail image, in pixels.'),
    'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The width of the image, in pixels.',
    ),
  }).describe('Image belonging to a custom search result.'),
  'kind?': type('string').describe(
    'A unique identifier for the type of current object. For this API, it is `customsearch#result.`',
  ),
  'labels?': type(
    type({
      'displayName?': type('string').describe(
        'The display name of a refinement label. This is the name you should display in your user interface.',
      ),
      'label_with_op?': type('string').describe(
        'Refinement label and the associated refinement operation.',
      ),
      'name?': type('string').describe(
        "The name of a refinement label, which you can use to refine searches. Don't display this in your user interface; instead, use displayName.",
      ),
    }).describe('Refinement label associated with a custom search result.'),
  )
    .array()
    .describe('Encapsulates all information about refinement labels.'),
  'link?': type('string').describe(
    'The full URL to which the search result is pointing, e.g. http://www.example.com/foo/bar.',
  ),
  'mime?': type('string').describe('The MIME type of the search result.'),
  'pagemap?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Contains [PageMap](https://developers.google.com/custom-search/docs/structured_data#pagemaps) information for this search result.',
  ),
  'snippet?': type('string').describe('The snippet of the search result, in plain text.'),
  'title?': type('string').describe('The title of the search result, in plain text.'),
}).describe('A custom search result.')

export type Result = typeof ResultSchema.infer

export const SearchSchema = type({
  'context?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Metadata and refinements associated with the given search engine, including: * The name of the search engine that was used for the query. * A set of [facet objects](https://developers.google.com/custom-search/docs/refinements#create) (refinements) you can use for refining a search.',
  ),
  'items?': type(ResultSchema).array().describe('The current set of custom search results.'),
  'kind?': type('string').describe(
    'Unique identifier for the type of current object. For this API, it is customsearch#search.',
  ),
  'promotions?': type(PromotionSchema)
    .array()
    .describe(
      "The set of [promotions](https://developers.google.com/custom-search/docs/promotions). Present only if the custom search engine's configuration files define any promotions for the given query.",
    ),
  'queries?': type({
    'nextPage?': type(
      type({
        'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of search results returned in this set.',
        ),
        'cr?': type('string').describe(
          "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
        ),
        'cx?': type('string').describe(
          'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
        ),
        'dateRestrict?': type('string').describe(
          'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
        ),
        'disableCnTwTranslation?': type('string').describe(
          'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
        ),
        'exactTerms?': type('string').describe(
          'Identifies a phrase that all documents in the search results must contain.',
        ),
        'excludeTerms?': type('string').describe(
          'Identifies a word or phrase that should not appear in any documents in the search results.',
        ),
        'fileType?': type('string').describe(
          "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
        ),
        'filter?': type('string').describe(
          "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
        ),
        'gl?': type('string').describe(
          'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
        ),
        'googleHost?': type('string').describe(
          'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
        ),
        'highRange?': type('string').describe(
          'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
        ),
        'hl?': type('string').describe(
          'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
        ),
        'hq?': type('string').describe(
          'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
        ),
        'imgColorType?': type('string').describe(
          'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
        ),
        'imgDominantColor?': type('string').describe(
          'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
        ),
        'imgSize?': type('string').describe(
          'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
        ),
        'imgType?': type('string').describe(
          'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
        ),
        'inputEncoding?': type('string').describe(
          'The character encoding supported for search requests.',
        ),
        'language?': type('string').describe('The language of the search results.'),
        'linkSite?': type('string').describe(
          'Specifies that all results should contain a link to a specific URL.',
        ),
        'lowRange?': type('string').describe(
          'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
        ),
        'orTerms?': type('string').describe(
          'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
        ),
        'outputEncoding?': type('string').describe(
          'The character encoding supported for search results.',
        ),
        'relatedSite?': type('string').describe(
          'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
        ),
        'rights?': type('string').describe(
          'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
        ),
        'safe?': type('string').describe(
          'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
        ),
        'searchTerms?': type('string').describe('The search terms entered by the user.'),
        'searchType?': type('string').describe(
          'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
        ),
        'siteSearch?': type('string').describe('Restricts results to URLs from a specified site.'),
        'siteSearchFilter?': type('string').describe(
          'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
        ),
        'sort?': type('string').describe(
          'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
        ),
        'startPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The page number of this set of results, where the page length is set by the `count` property.',
        ),
        'title?': type('string').describe('A description of the query.'),
        'totalResults?': type('string').describe(
          'Estimated number of total search results. May not be accurate.',
        ),
      }).describe('Custom search request metadata.'),
    )
      .array()
      .describe('Metadata representing the next page of results, if applicable.'),
    'previousPage?': type(
      type({
        'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of search results returned in this set.',
        ),
        'cr?': type('string').describe(
          "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
        ),
        'cx?': type('string').describe(
          'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
        ),
        'dateRestrict?': type('string').describe(
          'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
        ),
        'disableCnTwTranslation?': type('string').describe(
          'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
        ),
        'exactTerms?': type('string').describe(
          'Identifies a phrase that all documents in the search results must contain.',
        ),
        'excludeTerms?': type('string').describe(
          'Identifies a word or phrase that should not appear in any documents in the search results.',
        ),
        'fileType?': type('string').describe(
          "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
        ),
        'filter?': type('string').describe(
          "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
        ),
        'gl?': type('string').describe(
          'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
        ),
        'googleHost?': type('string').describe(
          'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
        ),
        'highRange?': type('string').describe(
          'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
        ),
        'hl?': type('string').describe(
          'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
        ),
        'hq?': type('string').describe(
          'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
        ),
        'imgColorType?': type('string').describe(
          'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
        ),
        'imgDominantColor?': type('string').describe(
          'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
        ),
        'imgSize?': type('string').describe(
          'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
        ),
        'imgType?': type('string').describe(
          'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
        ),
        'inputEncoding?': type('string').describe(
          'The character encoding supported for search requests.',
        ),
        'language?': type('string').describe('The language of the search results.'),
        'linkSite?': type('string').describe(
          'Specifies that all results should contain a link to a specific URL.',
        ),
        'lowRange?': type('string').describe(
          'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
        ),
        'orTerms?': type('string').describe(
          'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
        ),
        'outputEncoding?': type('string').describe(
          'The character encoding supported for search results.',
        ),
        'relatedSite?': type('string').describe(
          'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
        ),
        'rights?': type('string').describe(
          'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
        ),
        'safe?': type('string').describe(
          'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
        ),
        'searchTerms?': type('string').describe('The search terms entered by the user.'),
        'searchType?': type('string').describe(
          'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
        ),
        'siteSearch?': type('string').describe('Restricts results to URLs from a specified site.'),
        'siteSearchFilter?': type('string').describe(
          'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
        ),
        'sort?': type('string').describe(
          'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
        ),
        'startPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The page number of this set of results, where the page length is set by the `count` property.',
        ),
        'title?': type('string').describe('A description of the query.'),
        'totalResults?': type('string').describe(
          'Estimated number of total search results. May not be accurate.',
        ),
      }).describe('Custom search request metadata.'),
    )
      .array()
      .describe('Metadata representing the previous page of results, if applicable.'),
    'request?': type(
      type({
        'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of search results returned in this set.',
        ),
        'cr?': type('string').describe(
          "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
        ),
        'cx?': type('string').describe(
          'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
        ),
        'dateRestrict?': type('string').describe(
          'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
        ),
        'disableCnTwTranslation?': type('string').describe(
          'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
        ),
        'exactTerms?': type('string').describe(
          'Identifies a phrase that all documents in the search results must contain.',
        ),
        'excludeTerms?': type('string').describe(
          'Identifies a word or phrase that should not appear in any documents in the search results.',
        ),
        'fileType?': type('string').describe(
          "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
        ),
        'filter?': type('string').describe(
          "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
        ),
        'gl?': type('string').describe(
          'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
        ),
        'googleHost?': type('string').describe(
          'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
        ),
        'highRange?': type('string').describe(
          'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
        ),
        'hl?': type('string').describe(
          'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
        ),
        'hq?': type('string').describe(
          'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
        ),
        'imgColorType?': type('string').describe(
          'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
        ),
        'imgDominantColor?': type('string').describe(
          'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
        ),
        'imgSize?': type('string').describe(
          'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
        ),
        'imgType?': type('string').describe(
          'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
        ),
        'inputEncoding?': type('string').describe(
          'The character encoding supported for search requests.',
        ),
        'language?': type('string').describe('The language of the search results.'),
        'linkSite?': type('string').describe(
          'Specifies that all results should contain a link to a specific URL.',
        ),
        'lowRange?': type('string').describe(
          'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
        ),
        'orTerms?': type('string').describe(
          'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
        ),
        'outputEncoding?': type('string').describe(
          'The character encoding supported for search results.',
        ),
        'relatedSite?': type('string').describe(
          'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
        ),
        'rights?': type('string').describe(
          'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
        ),
        'safe?': type('string').describe(
          'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
        ),
        'searchTerms?': type('string').describe('The search terms entered by the user.'),
        'searchType?': type('string').describe(
          'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
        ),
        'siteSearch?': type('string').describe('Restricts results to URLs from a specified site.'),
        'siteSearchFilter?': type('string').describe(
          'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
        ),
        'sort?': type('string').describe(
          'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
        ),
        'startPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The page number of this set of results, where the page length is set by the `count` property.',
        ),
        'title?': type('string').describe('A description of the query.'),
        'totalResults?': type('string').describe(
          'Estimated number of total search results. May not be accurate.',
        ),
      }).describe('Custom search request metadata.'),
    )
      .array()
      .describe('Metadata representing the current request.'),
  }).describe('Query metadata for the previous, current, and next pages of results.'),
  'searchInformation?': type({
    'formattedSearchTime?': type('string').describe(
      'The time taken for the server to return search results, formatted according to locale style.',
    ),
    'formattedTotalResults?': type('string').describe(
      'The total number of search results, formatted according to locale style.',
    ),
    'searchTime?': type('number').describe(
      'The time taken for the server to return search results.',
    ),
    'totalResults?': type('string').describe(
      'The total number of search results returned by the query.',
    ),
  }).describe('Metadata about a search operation.'),
  'spelling?': type({
    'correctedQuery?': type('string').describe('The corrected query.'),
    'htmlCorrectedQuery?': type('string').describe('The corrected query, formatted in HTML.'),
  }).describe('Spell correction information for a query.'),
  'url?': type({
    'template?': type('string').describe(
      'The actual [OpenSearch template](http://www.opensearch.org/specifications/opensearch/1.1#opensearch_url_template_syntax) for this API.',
    ),
    'type?': type('string').describe(
      'The MIME type of the OpenSearch URL template for the Custom Search JSON API.',
    ),
  }).describe('OpenSearch template and URL.'),
}).describe('Response to a custom search request.')

export type Search = typeof SearchSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getCustomsearchV1Handler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'c2coff?': 'string',
      'cr?': 'string',
      'cx?': 'string',
      'dateRestrict?': 'string',
      'exactTerms?': 'string',
      'excludeTerms?': 'string',
      'fileType?': 'string',
      'filter?': 'string',
      'gl?': 'string',
      'googlehost?': 'string',
      'highRange?': 'string',
      'hl?': 'string',
      'hq?': 'string',
      'imgColorType?': "'imgColorTypeUndefined' | 'mono' | 'gray' | 'color' | 'trans'",
      'imgDominantColor?':
        "'imgDominantColorUndefined' | 'black' | 'blue' | 'brown' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'white' | 'yellow'",
      'imgSize?':
        "'imgSizeUndefined' | 'HUGE' | 'ICON' | 'LARGE' | 'MEDIUM' | 'SMALL' | 'XLARGE' | 'XXLARGE'",
      'imgType?':
        "'imgTypeUndefined' | 'clipart' | 'face' | 'lineart' | 'stock' | 'photo' | 'animated'",
      'linkSite?': 'string',
      'lowRange?': 'string',
      'lr?': 'string',
      'num?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orTerms?': 'string',
      'q?': 'string',
      'relatedSite?': 'string',
      'rights?': 'string',
      'safe?': "'safeUndefined' | 'active' | 'high' | 'medium' | 'off'",
      'searchType?': "'searchTypeUndefined' | 'image'",
      'siteSearch?': 'string',
      'siteSearchFilter?': "'siteSearchFilterUndefined' | 'e' | 'i'",
      'sort?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchSchema['~standard'] },
})

export const getCustomsearchV1SiterestrictHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'c2coff?': 'string',
      'cr?': 'string',
      'cx?': 'string',
      'dateRestrict?': 'string',
      'exactTerms?': 'string',
      'excludeTerms?': 'string',
      'fileType?': 'string',
      'filter?': 'string',
      'gl?': 'string',
      'googlehost?': 'string',
      'highRange?': 'string',
      'hl?': 'string',
      'hq?': 'string',
      'imgColorType?': "'imgColorTypeUndefined' | 'mono' | 'gray' | 'color' | 'trans'",
      'imgDominantColor?':
        "'imgDominantColorUndefined' | 'black' | 'blue' | 'brown' | 'gray' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'teal' | 'white' | 'yellow'",
      'imgSize?':
        "'imgSizeUndefined' | 'HUGE' | 'ICON' | 'LARGE' | 'MEDIUM' | 'SMALL' | 'XLARGE' | 'XXLARGE'",
      'imgType?':
        "'imgTypeUndefined' | 'clipart' | 'face' | 'lineart' | 'stock' | 'photo' | 'animated'",
      'linkSite?': 'string',
      'lowRange?': 'string',
      'lr?': 'string',
      'num?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orTerms?': 'string',
      'q?': 'string',
      'relatedSite?': 'string',
      'rights?': 'string',
      'safe?': "'safeUndefined' | 'active' | 'high' | 'medium' | 'off'",
      'searchType?': "'searchTypeUndefined' | 'image'",
      'siteSearch?': 'string',
      'siteSearchFilter?': "'siteSearchFilterUndefined' | 'e' | 'i'",
      'sort?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SearchSchema['~standard'] },
})
