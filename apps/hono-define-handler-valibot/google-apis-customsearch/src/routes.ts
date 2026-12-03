import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PromotionSchema = v.pipe(
  v.partial(
    v.object({
      bodyLines: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                htmlTitle: v.pipe(
                  v.string(),
                  v.description("The block object's text in HTML, if it has text."),
                ),
                link: v.pipe(
                  v.string(),
                  v.description("The anchor text of the block object's link, if it has a link."),
                ),
                title: v.pipe(
                  v.string(),
                  v.description("The block object's text, if it has text."),
                ),
                url: v.pipe(
                  v.string(),
                  v.description("The URL of the block object's link, if it has one."),
                ),
              }),
            ),
            v.description('Block object belonging to a promotion.'),
          ),
        ),
        v.description('An array of block objects for this promotion.'),
      ),
      displayLink: v.pipe(
        v.string(),
        v.description("An abridged version of this search's result URL, e.g. www.example.com."),
      ),
      htmlTitle: v.pipe(v.string(), v.description('The title of the promotion, in HTML.')),
      image: v.pipe(
        v.partial(
          v.object({
            height: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Image height in pixels.'),
            ),
            source: v.pipe(v.string(), v.description('URL of the image for this promotion link.')),
            width: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Image width in pixels.'),
            ),
          }),
        ),
        v.description('Image belonging to a promotion.'),
      ),
      link: v.pipe(v.string(), v.description('The URL of the promotion.')),
      title: v.pipe(v.string(), v.description('The title of the promotion.')),
    }),
  ),
  v.description('Promotion result.'),
)

export type Promotion = v.InferOutput<typeof PromotionSchema>

export const ResultSchema = v.pipe(
  v.partial(
    v.object({
      cacheId: v.pipe(
        v.string(),
        v.description("Indicates the ID of Google's cached version of the search result."),
      ),
      displayLink: v.pipe(
        v.string(),
        v.description('An abridged version of this search result’s URL, e.g. www.example.com.'),
      ),
      fileFormat: v.pipe(v.string(), v.description('The file format of the search result.')),
      formattedUrl: v.pipe(
        v.string(),
        v.description('The URL displayed after the snippet for each search result.'),
      ),
      htmlFormattedUrl: v.pipe(
        v.string(),
        v.description('The HTML-formatted URL displayed after the snippet for each search result.'),
      ),
      htmlSnippet: v.pipe(v.string(), v.description('The snippet of the search result, in HTML.')),
      htmlTitle: v.pipe(v.string(), v.description('The title of the search result, in HTML.')),
      image: v.pipe(
        v.partial(
          v.object({
            byteSize: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The size of the image, in bytes.'),
            ),
            contextLink: v.pipe(
              v.string(),
              v.description('A URL pointing to the webpage hosting the image.'),
            ),
            height: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The height of the image, in pixels.'),
            ),
            thumbnailHeight: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The height of the thumbnail image, in pixels.'),
            ),
            thumbnailLink: v.pipe(v.string(), v.description('A URL to the thumbnail image.')),
            thumbnailWidth: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The width of the thumbnail image, in pixels.'),
            ),
            width: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The width of the image, in pixels.'),
            ),
          }),
        ),
        v.description('Image belonging to a custom search result.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for the type of current object. For this API, it is `customsearch#result.`',
        ),
      ),
      labels: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(
                  v.string(),
                  v.description(
                    'The display name of a refinement label. This is the name you should display in your user interface.',
                  ),
                ),
                label_with_op: v.pipe(
                  v.string(),
                  v.description('Refinement label and the associated refinement operation.'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a refinement label, which you can use to refine searches. Don't display this in your user interface; instead, use displayName.",
                  ),
                ),
              }),
            ),
            v.description('Refinement label associated with a custom search result.'),
          ),
        ),
        v.description('Encapsulates all information about refinement labels.'),
      ),
      link: v.pipe(
        v.string(),
        v.description(
          'The full URL to which the search result is pointing, e.g. http://www.example.com/foo/bar.',
        ),
      ),
      mime: v.pipe(v.string(), v.description('The MIME type of the search result.')),
      pagemap: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Contains [PageMap](https://developers.google.com/custom-search/docs/structured_data#pagemaps) information for this search result.',
        ),
      ),
      snippet: v.pipe(
        v.string(),
        v.description('The snippet of the search result, in plain text.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the search result, in plain text.')),
    }),
  ),
  v.description('A custom search result.'),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const SearchSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Metadata and refinements associated with the given search engine, including: * The name of the search engine that was used for the query. * A set of [facet objects](https://developers.google.com/custom-search/docs/refinements#create) (refinements) you can use for refining a search.',
        ),
      ),
      items: v.pipe(
        v.array(ResultSchema),
        v.description('The current set of custom search results.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the type of current object. For this API, it is customsearch#search.',
        ),
      ),
      promotions: v.pipe(
        v.array(PromotionSchema),
        v.description(
          "The set of [promotions](https://developers.google.com/custom-search/docs/promotions). Present only if the custom search engine's configuration files define any promotions for the given query.",
        ),
      ),
      queries: v.pipe(
        v.partial(
          v.object({
            nextPage: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      count: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('Number of search results returned in this set.'),
                      ),
                      cr: v.pipe(
                        v.string(),
                        v.description(
                          "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                        ),
                      ),
                      cx: v.pipe(
                        v.string(),
                        v.description(
                          'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                        ),
                      ),
                      dateRestrict: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                        ),
                      ),
                      disableCnTwTranslation: v.pipe(
                        v.string(),
                        v.description(
                          'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                        ),
                      ),
                      exactTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Identifies a phrase that all documents in the search results must contain.',
                        ),
                      ),
                      excludeTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Identifies a word or phrase that should not appear in any documents in the search results.',
                        ),
                      ),
                      fileType: v.pipe(
                        v.string(),
                        v.description(
                          "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                        ),
                      ),
                      filter: v.pipe(
                        v.string(),
                        v.description(
                          "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                        ),
                      ),
                      gl: v.pipe(
                        v.string(),
                        v.description(
                          'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                        ),
                      ),
                      googleHost: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                        ),
                      ),
                      highRange: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                        ),
                      ),
                      hl: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                        ),
                      ),
                      hq: v.pipe(
                        v.string(),
                        v.description(
                          'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                        ),
                      ),
                      imgColorType: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                        ),
                      ),
                      imgDominantColor: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                        ),
                      ),
                      imgSize: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                        ),
                      ),
                      imgType: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                        ),
                      ),
                      inputEncoding: v.pipe(
                        v.string(),
                        v.description('The character encoding supported for search requests.'),
                      ),
                      language: v.pipe(
                        v.string(),
                        v.description('The language of the search results.'),
                      ),
                      linkSite: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that all results should contain a link to a specific URL.',
                        ),
                      ),
                      lowRange: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                        ),
                      ),
                      orTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                        ),
                      ),
                      outputEncoding: v.pipe(
                        v.string(),
                        v.description('The character encoding supported for search results.'),
                      ),
                      relatedSite: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                        ),
                      ),
                      rights: v.pipe(
                        v.string(),
                        v.description(
                          'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                        ),
                      ),
                      safe: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                        ),
                      ),
                      searchTerms: v.pipe(
                        v.string(),
                        v.description('The search terms entered by the user.'),
                      ),
                      searchType: v.pipe(
                        v.string(),
                        v.description(
                          'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                        ),
                      ),
                      siteSearch: v.pipe(
                        v.string(),
                        v.description('Restricts results to URLs from a specified site.'),
                      ),
                      siteSearchFilter: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                        ),
                      ),
                      sort: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                        ),
                      ),
                      startIndex: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                        ),
                      ),
                      startPage: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'The page number of this set of results, where the page length is set by the `count` property.',
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('A description of the query.')),
                      totalResults: v.pipe(
                        v.string(),
                        v.description(
                          'Estimated number of total search results. May not be accurate.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Custom search request metadata.'),
                ),
              ),
              v.description('Metadata representing the next page of results, if applicable.'),
            ),
            previousPage: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      count: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('Number of search results returned in this set.'),
                      ),
                      cr: v.pipe(
                        v.string(),
                        v.description(
                          "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                        ),
                      ),
                      cx: v.pipe(
                        v.string(),
                        v.description(
                          'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                        ),
                      ),
                      dateRestrict: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                        ),
                      ),
                      disableCnTwTranslation: v.pipe(
                        v.string(),
                        v.description(
                          'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                        ),
                      ),
                      exactTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Identifies a phrase that all documents in the search results must contain.',
                        ),
                      ),
                      excludeTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Identifies a word or phrase that should not appear in any documents in the search results.',
                        ),
                      ),
                      fileType: v.pipe(
                        v.string(),
                        v.description(
                          "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                        ),
                      ),
                      filter: v.pipe(
                        v.string(),
                        v.description(
                          "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                        ),
                      ),
                      gl: v.pipe(
                        v.string(),
                        v.description(
                          'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                        ),
                      ),
                      googleHost: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                        ),
                      ),
                      highRange: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                        ),
                      ),
                      hl: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                        ),
                      ),
                      hq: v.pipe(
                        v.string(),
                        v.description(
                          'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                        ),
                      ),
                      imgColorType: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                        ),
                      ),
                      imgDominantColor: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                        ),
                      ),
                      imgSize: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                        ),
                      ),
                      imgType: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                        ),
                      ),
                      inputEncoding: v.pipe(
                        v.string(),
                        v.description('The character encoding supported for search requests.'),
                      ),
                      language: v.pipe(
                        v.string(),
                        v.description('The language of the search results.'),
                      ),
                      linkSite: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that all results should contain a link to a specific URL.',
                        ),
                      ),
                      lowRange: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                        ),
                      ),
                      orTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                        ),
                      ),
                      outputEncoding: v.pipe(
                        v.string(),
                        v.description('The character encoding supported for search results.'),
                      ),
                      relatedSite: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                        ),
                      ),
                      rights: v.pipe(
                        v.string(),
                        v.description(
                          'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                        ),
                      ),
                      safe: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                        ),
                      ),
                      searchTerms: v.pipe(
                        v.string(),
                        v.description('The search terms entered by the user.'),
                      ),
                      searchType: v.pipe(
                        v.string(),
                        v.description(
                          'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                        ),
                      ),
                      siteSearch: v.pipe(
                        v.string(),
                        v.description('Restricts results to URLs from a specified site.'),
                      ),
                      siteSearchFilter: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                        ),
                      ),
                      sort: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                        ),
                      ),
                      startIndex: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                        ),
                      ),
                      startPage: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'The page number of this set of results, where the page length is set by the `count` property.',
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('A description of the query.')),
                      totalResults: v.pipe(
                        v.string(),
                        v.description(
                          'Estimated number of total search results. May not be accurate.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Custom search request metadata.'),
                ),
              ),
              v.description('Metadata representing the previous page of results, if applicable.'),
            ),
            request: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      count: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description('Number of search results returned in this set.'),
                      ),
                      cr: v.pipe(
                        v.string(),
                        v.description(
                          "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                        ),
                      ),
                      cx: v.pipe(
                        v.string(),
                        v.description(
                          'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                        ),
                      ),
                      dateRestrict: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                        ),
                      ),
                      disableCnTwTranslation: v.pipe(
                        v.string(),
                        v.description(
                          'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                        ),
                      ),
                      exactTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Identifies a phrase that all documents in the search results must contain.',
                        ),
                      ),
                      excludeTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Identifies a word or phrase that should not appear in any documents in the search results.',
                        ),
                      ),
                      fileType: v.pipe(
                        v.string(),
                        v.description(
                          "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                        ),
                      ),
                      filter: v.pipe(
                        v.string(),
                        v.description(
                          "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                        ),
                      ),
                      gl: v.pipe(
                        v.string(),
                        v.description(
                          'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                        ),
                      ),
                      googleHost: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                        ),
                      ),
                      highRange: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                        ),
                      ),
                      hl: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                        ),
                      ),
                      hq: v.pipe(
                        v.string(),
                        v.description(
                          'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                        ),
                      ),
                      imgColorType: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                        ),
                      ),
                      imgDominantColor: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                        ),
                      ),
                      imgSize: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                        ),
                      ),
                      imgType: v.pipe(
                        v.string(),
                        v.description(
                          'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                        ),
                      ),
                      inputEncoding: v.pipe(
                        v.string(),
                        v.description('The character encoding supported for search requests.'),
                      ),
                      language: v.pipe(
                        v.string(),
                        v.description('The language of the search results.'),
                      ),
                      linkSite: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that all results should contain a link to a specific URL.',
                        ),
                      ),
                      lowRange: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                        ),
                      ),
                      orTerms: v.pipe(
                        v.string(),
                        v.description(
                          'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                        ),
                      ),
                      outputEncoding: v.pipe(
                        v.string(),
                        v.description('The character encoding supported for search results.'),
                      ),
                      relatedSite: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                        ),
                      ),
                      rights: v.pipe(
                        v.string(),
                        v.description(
                          'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                        ),
                      ),
                      safe: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                        ),
                      ),
                      searchTerms: v.pipe(
                        v.string(),
                        v.description('The search terms entered by the user.'),
                      ),
                      searchType: v.pipe(
                        v.string(),
                        v.description(
                          'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                        ),
                      ),
                      siteSearch: v.pipe(
                        v.string(),
                        v.description('Restricts results to URLs from a specified site.'),
                      ),
                      siteSearchFilter: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                        ),
                      ),
                      sort: v.pipe(
                        v.string(),
                        v.description(
                          'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                        ),
                      ),
                      startIndex: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                        ),
                      ),
                      startPage: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'The page number of this set of results, where the page length is set by the `count` property.',
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('A description of the query.')),
                      totalResults: v.pipe(
                        v.string(),
                        v.description(
                          'Estimated number of total search results. May not be accurate.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Custom search request metadata.'),
                ),
              ),
              v.description('Metadata representing the current request.'),
            ),
          }),
        ),
        v.description('Query metadata for the previous, current, and next pages of results.'),
      ),
      searchInformation: v.pipe(
        v.partial(
          v.object({
            formattedSearchTime: v.pipe(
              v.string(),
              v.description(
                'The time taken for the server to return search results, formatted according to locale style.',
              ),
            ),
            formattedTotalResults: v.pipe(
              v.string(),
              v.description(
                'The total number of search results, formatted according to locale style.',
              ),
            ),
            searchTime: v.pipe(
              v.number(),
              v.description('The time taken for the server to return search results.'),
            ),
            totalResults: v.pipe(
              v.string(),
              v.description('The total number of search results returned by the query.'),
            ),
          }),
        ),
        v.description('Metadata about a search operation.'),
      ),
      spelling: v.pipe(
        v.partial(
          v.object({
            correctedQuery: v.pipe(v.string(), v.description('The corrected query.')),
            htmlCorrectedQuery: v.pipe(
              v.string(),
              v.description('The corrected query, formatted in HTML.'),
            ),
          }),
        ),
        v.description('Spell correction information for a query.'),
      ),
      url: v.pipe(
        v.partial(
          v.object({
            template: v.pipe(
              v.string(),
              v.description(
                'The actual [OpenSearch template](http://www.opensearch.org/specifications/opensearch/1.1#opensearch_url_template_syntax) for this API.',
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'The MIME type of the OpenSearch URL template for the Custom Search JSON API.',
              ),
            ),
          }),
        ),
        v.description('OpenSearch template and URL.'),
      ),
    }),
  ),
  v.description('Response to a custom search request.'),
)

export type Search = v.InferOutput<typeof SearchSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getCustomsearchV1Handler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      c2coff: v.string(),
      cr: v.string(),
      cx: v.string(),
      dateRestrict: v.string(),
      exactTerms: v.string(),
      excludeTerms: v.string(),
      fileType: v.string(),
      filter: v.string(),
      gl: v.string(),
      googlehost: v.string(),
      highRange: v.string(),
      hl: v.string(),
      hq: v.string(),
      imgColorType: v.picklist(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans']),
      imgDominantColor: v.picklist([
        'imgDominantColorUndefined',
        'black',
        'blue',
        'brown',
        'gray',
        'green',
        'orange',
        'pink',
        'purple',
        'red',
        'teal',
        'white',
        'yellow',
      ]),
      imgSize: v.picklist([
        'imgSizeUndefined',
        'HUGE',
        'ICON',
        'LARGE',
        'MEDIUM',
        'SMALL',
        'XLARGE',
        'XXLARGE',
      ]),
      imgType: v.picklist([
        'imgTypeUndefined',
        'clipart',
        'face',
        'lineart',
        'stock',
        'photo',
        'animated',
      ]),
      linkSite: v.string(),
      lowRange: v.string(),
      lr: v.string(),
      num: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      orTerms: v.string(),
      q: v.string(),
      relatedSite: v.string(),
      rights: v.string(),
      safe: v.picklist(['safeUndefined', 'active', 'high', 'medium', 'off']),
      searchType: v.picklist(['searchTypeUndefined', 'image']),
      siteSearch: v.string(),
      siteSearchFilter: v.picklist(['siteSearchFilterUndefined', 'e', 'i']),
      sort: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SearchSchema,
})

export const getCustomsearchV1SiterestrictHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      c2coff: v.string(),
      cr: v.string(),
      cx: v.string(),
      dateRestrict: v.string(),
      exactTerms: v.string(),
      excludeTerms: v.string(),
      fileType: v.string(),
      filter: v.string(),
      gl: v.string(),
      googlehost: v.string(),
      highRange: v.string(),
      hl: v.string(),
      hq: v.string(),
      imgColorType: v.picklist(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans']),
      imgDominantColor: v.picklist([
        'imgDominantColorUndefined',
        'black',
        'blue',
        'brown',
        'gray',
        'green',
        'orange',
        'pink',
        'purple',
        'red',
        'teal',
        'white',
        'yellow',
      ]),
      imgSize: v.picklist([
        'imgSizeUndefined',
        'HUGE',
        'ICON',
        'LARGE',
        'MEDIUM',
        'SMALL',
        'XLARGE',
        'XXLARGE',
      ]),
      imgType: v.picklist([
        'imgTypeUndefined',
        'clipart',
        'face',
        'lineart',
        'stock',
        'photo',
        'animated',
      ]),
      linkSite: v.string(),
      lowRange: v.string(),
      lr: v.string(),
      num: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      orTerms: v.string(),
      q: v.string(),
      relatedSite: v.string(),
      rights: v.string(),
      safe: v.picklist(['safeUndefined', 'active', 'high', 'medium', 'off']),
      searchType: v.picklist(['searchTypeUndefined', 'image']),
      siteSearch: v.string(),
      siteSearchFilter: v.picklist(['siteSearchFilterUndefined', 'e', 'i']),
      sort: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SearchSchema,
})
