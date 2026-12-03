import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PromotionSchema = z
  .object({
    bodyLines: z
      .array(
        z
          .object({
            htmlTitle: z
              .string()
              .meta({ description: "The block object's text in HTML, if it has text." })
              .exactOptional(),
            link: z
              .string()
              .meta({
                description: "The anchor text of the block object's link, if it has a link.",
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: "The block object's text, if it has text." })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: "The URL of the block object's link, if it has one." })
              .exactOptional(),
          })
          .meta({ description: 'Block object belonging to a promotion.' }),
      )
      .meta({ description: 'An array of block objects for this promotion.' })
      .exactOptional(),
    displayLink: z
      .string()
      .meta({
        description: "An abridged version of this search's result URL, e.g. www.example.com.",
      })
      .exactOptional(),
    htmlTitle: z
      .string()
      .meta({ description: 'The title of the promotion, in HTML.' })
      .exactOptional(),
    image: z
      .object({
        height: z.int32().meta({ description: 'Image height in pixels.' }).exactOptional(),
        source: z
          .string()
          .meta({ description: 'URL of the image for this promotion link.' })
          .exactOptional(),
        width: z.int32().meta({ description: 'Image width in pixels.' }).exactOptional(),
      })
      .meta({ description: 'Image belonging to a promotion.' })
      .exactOptional(),
    link: z.string().meta({ description: 'The URL of the promotion.' }).exactOptional(),
    title: z.string().meta({ description: 'The title of the promotion.' }).exactOptional(),
  })
  .meta({ description: 'Promotion result.' })

export type Promotion = z.infer<typeof PromotionSchema>

export const ResultSchema = z
  .object({
    cacheId: z
      .string()
      .meta({ description: "Indicates the ID of Google's cached version of the search result." })
      .exactOptional(),
    displayLink: z
      .string()
      .meta({
        description: 'An abridged version of this search result’s URL, e.g. www.example.com.',
      })
      .exactOptional(),
    fileFormat: z
      .string()
      .meta({ description: 'The file format of the search result.' })
      .exactOptional(),
    formattedUrl: z
      .string()
      .meta({ description: 'The URL displayed after the snippet for each search result.' })
      .exactOptional(),
    htmlFormattedUrl: z
      .string()
      .meta({
        description: 'The HTML-formatted URL displayed after the snippet for each search result.',
      })
      .exactOptional(),
    htmlSnippet: z
      .string()
      .meta({ description: 'The snippet of the search result, in HTML.' })
      .exactOptional(),
    htmlTitle: z
      .string()
      .meta({ description: 'The title of the search result, in HTML.' })
      .exactOptional(),
    image: z
      .object({
        byteSize: z
          .int32()
          .meta({ description: 'The size of the image, in bytes.' })
          .exactOptional(),
        contextLink: z
          .string()
          .meta({ description: 'A URL pointing to the webpage hosting the image.' })
          .exactOptional(),
        height: z
          .int32()
          .meta({ description: 'The height of the image, in pixels.' })
          .exactOptional(),
        thumbnailHeight: z
          .int32()
          .meta({ description: 'The height of the thumbnail image, in pixels.' })
          .exactOptional(),
        thumbnailLink: z
          .string()
          .meta({ description: 'A URL to the thumbnail image.' })
          .exactOptional(),
        thumbnailWidth: z
          .int32()
          .meta({ description: 'The width of the thumbnail image, in pixels.' })
          .exactOptional(),
        width: z
          .int32()
          .meta({ description: 'The width of the image, in pixels.' })
          .exactOptional(),
      })
      .meta({ description: 'Image belonging to a custom search result.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'A unique identifier for the type of current object. For this API, it is `customsearch#result.`',
      })
      .exactOptional(),
    labels: z
      .array(
        z
          .object({
            displayName: z
              .string()
              .meta({
                description:
                  'The display name of a refinement label. This is the name you should display in your user interface.',
              })
              .exactOptional(),
            label_with_op: z
              .string()
              .meta({ description: 'Refinement label and the associated refinement operation.' })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  "The name of a refinement label, which you can use to refine searches. Don't display this in your user interface; instead, use displayName.",
              })
              .exactOptional(),
          })
          .meta({ description: 'Refinement label associated with a custom search result.' }),
      )
      .meta({ description: 'Encapsulates all information about refinement labels.' })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'The full URL to which the search result is pointing, e.g. http://www.example.com/foo/bar.',
      })
      .exactOptional(),
    mime: z.string().meta({ description: 'The MIME type of the search result.' }).exactOptional(),
    pagemap: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Contains [PageMap](https://developers.google.com/custom-search/docs/structured_data#pagemaps) information for this search result.',
      })
      .exactOptional(),
    snippet: z
      .string()
      .meta({ description: 'The snippet of the search result, in plain text.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the search result, in plain text.' })
      .exactOptional(),
  })
  .meta({ description: 'A custom search result.' })

export type Result = z.infer<typeof ResultSchema>

export const SearchSchema = z
  .object({
    context: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Metadata and refinements associated with the given search engine, including: * The name of the search engine that was used for the query. * A set of [facet objects](https://developers.google.com/custom-search/docs/refinements#create) (refinements) you can use for refining a search.',
      })
      .exactOptional(),
    items: z
      .array(ResultSchema)
      .meta({ description: 'The current set of custom search results.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Unique identifier for the type of current object. For this API, it is customsearch#search.',
      })
      .exactOptional(),
    promotions: z
      .array(PromotionSchema)
      .meta({
        description:
          "The set of [promotions](https://developers.google.com/custom-search/docs/promotions). Present only if the custom search engine's configuration files define any promotions for the given query.",
      })
      .exactOptional(),
    queries: z
      .object({
        nextPage: z
          .array(
            z
              .object({
                count: z
                  .int32()
                  .meta({ description: 'Number of search results returned in this set.' })
                  .exactOptional(),
                cr: z
                  .string()
                  .meta({
                    description:
                      "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                  })
                  .exactOptional(),
                cx: z
                  .string()
                  .meta({
                    description:
                      'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                  })
                  .exactOptional(),
                dateRestrict: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                  })
                  .exactOptional(),
                disableCnTwTranslation: z
                  .string()
                  .meta({
                    description:
                      'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                  })
                  .exactOptional(),
                exactTerms: z
                  .string()
                  .meta({
                    description:
                      'Identifies a phrase that all documents in the search results must contain.',
                  })
                  .exactOptional(),
                excludeTerms: z
                  .string()
                  .meta({
                    description:
                      'Identifies a word or phrase that should not appear in any documents in the search results.',
                  })
                  .exactOptional(),
                fileType: z
                  .string()
                  .meta({
                    description:
                      "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                  })
                  .exactOptional(),
                filter: z
                  .string()
                  .meta({
                    description:
                      "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                  })
                  .exactOptional(),
                gl: z
                  .string()
                  .meta({
                    description:
                      'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                  })
                  .exactOptional(),
                googleHost: z
                  .string()
                  .meta({
                    description:
                      'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                  })
                  .exactOptional(),
                highRange: z
                  .string()
                  .meta({
                    description:
                      'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                  })
                  .exactOptional(),
                hl: z
                  .string()
                  .meta({
                    description:
                      'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                  })
                  .exactOptional(),
                hq: z
                  .string()
                  .meta({
                    description:
                      'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                  })
                  .exactOptional(),
                imgColorType: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                  })
                  .exactOptional(),
                imgDominantColor: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                  })
                  .exactOptional(),
                imgSize: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                  })
                  .exactOptional(),
                imgType: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                  })
                  .exactOptional(),
                inputEncoding: z
                  .string()
                  .meta({ description: 'The character encoding supported for search requests.' })
                  .exactOptional(),
                language: z
                  .string()
                  .meta({ description: 'The language of the search results.' })
                  .exactOptional(),
                linkSite: z
                  .string()
                  .meta({
                    description:
                      'Specifies that all results should contain a link to a specific URL.',
                  })
                  .exactOptional(),
                lowRange: z
                  .string()
                  .meta({
                    description:
                      'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                  })
                  .exactOptional(),
                orTerms: z
                  .string()
                  .meta({
                    description:
                      'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                  })
                  .exactOptional(),
                outputEncoding: z
                  .string()
                  .meta({ description: 'The character encoding supported for search results.' })
                  .exactOptional(),
                relatedSite: z
                  .string()
                  .meta({
                    description:
                      'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                  })
                  .exactOptional(),
                rights: z
                  .string()
                  .meta({
                    description:
                      'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                  })
                  .exactOptional(),
                safe: z
                  .string()
                  .meta({
                    description:
                      'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                  })
                  .exactOptional(),
                searchTerms: z
                  .string()
                  .meta({ description: 'The search terms entered by the user.' })
                  .exactOptional(),
                searchType: z
                  .string()
                  .meta({
                    description:
                      'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                  })
                  .exactOptional(),
                siteSearch: z
                  .string()
                  .meta({ description: 'Restricts results to URLs from a specified site.' })
                  .exactOptional(),
                siteSearchFilter: z
                  .string()
                  .meta({
                    description:
                      'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                  })
                  .exactOptional(),
                sort: z
                  .string()
                  .meta({
                    description:
                      'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                  })
                  .exactOptional(),
                startIndex: z
                  .int32()
                  .meta({
                    description:
                      'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                  })
                  .exactOptional(),
                startPage: z
                  .int32()
                  .meta({
                    description:
                      'The page number of this set of results, where the page length is set by the `count` property.',
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ description: 'A description of the query.' })
                  .exactOptional(),
                totalResults: z
                  .string()
                  .meta({
                    description: 'Estimated number of total search results. May not be accurate.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Custom search request metadata.' }),
          )
          .meta({ description: 'Metadata representing the next page of results, if applicable.' })
          .exactOptional(),
        previousPage: z
          .array(
            z
              .object({
                count: z
                  .int32()
                  .meta({ description: 'Number of search results returned in this set.' })
                  .exactOptional(),
                cr: z
                  .string()
                  .meta({
                    description:
                      "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                  })
                  .exactOptional(),
                cx: z
                  .string()
                  .meta({
                    description:
                      'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                  })
                  .exactOptional(),
                dateRestrict: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                  })
                  .exactOptional(),
                disableCnTwTranslation: z
                  .string()
                  .meta({
                    description:
                      'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                  })
                  .exactOptional(),
                exactTerms: z
                  .string()
                  .meta({
                    description:
                      'Identifies a phrase that all documents in the search results must contain.',
                  })
                  .exactOptional(),
                excludeTerms: z
                  .string()
                  .meta({
                    description:
                      'Identifies a word or phrase that should not appear in any documents in the search results.',
                  })
                  .exactOptional(),
                fileType: z
                  .string()
                  .meta({
                    description:
                      "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                  })
                  .exactOptional(),
                filter: z
                  .string()
                  .meta({
                    description:
                      "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                  })
                  .exactOptional(),
                gl: z
                  .string()
                  .meta({
                    description:
                      'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                  })
                  .exactOptional(),
                googleHost: z
                  .string()
                  .meta({
                    description:
                      'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                  })
                  .exactOptional(),
                highRange: z
                  .string()
                  .meta({
                    description:
                      'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                  })
                  .exactOptional(),
                hl: z
                  .string()
                  .meta({
                    description:
                      'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                  })
                  .exactOptional(),
                hq: z
                  .string()
                  .meta({
                    description:
                      'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                  })
                  .exactOptional(),
                imgColorType: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                  })
                  .exactOptional(),
                imgDominantColor: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                  })
                  .exactOptional(),
                imgSize: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                  })
                  .exactOptional(),
                imgType: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                  })
                  .exactOptional(),
                inputEncoding: z
                  .string()
                  .meta({ description: 'The character encoding supported for search requests.' })
                  .exactOptional(),
                language: z
                  .string()
                  .meta({ description: 'The language of the search results.' })
                  .exactOptional(),
                linkSite: z
                  .string()
                  .meta({
                    description:
                      'Specifies that all results should contain a link to a specific URL.',
                  })
                  .exactOptional(),
                lowRange: z
                  .string()
                  .meta({
                    description:
                      'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                  })
                  .exactOptional(),
                orTerms: z
                  .string()
                  .meta({
                    description:
                      'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                  })
                  .exactOptional(),
                outputEncoding: z
                  .string()
                  .meta({ description: 'The character encoding supported for search results.' })
                  .exactOptional(),
                relatedSite: z
                  .string()
                  .meta({
                    description:
                      'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                  })
                  .exactOptional(),
                rights: z
                  .string()
                  .meta({
                    description:
                      'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                  })
                  .exactOptional(),
                safe: z
                  .string()
                  .meta({
                    description:
                      'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                  })
                  .exactOptional(),
                searchTerms: z
                  .string()
                  .meta({ description: 'The search terms entered by the user.' })
                  .exactOptional(),
                searchType: z
                  .string()
                  .meta({
                    description:
                      'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                  })
                  .exactOptional(),
                siteSearch: z
                  .string()
                  .meta({ description: 'Restricts results to URLs from a specified site.' })
                  .exactOptional(),
                siteSearchFilter: z
                  .string()
                  .meta({
                    description:
                      'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                  })
                  .exactOptional(),
                sort: z
                  .string()
                  .meta({
                    description:
                      'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                  })
                  .exactOptional(),
                startIndex: z
                  .int32()
                  .meta({
                    description:
                      'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                  })
                  .exactOptional(),
                startPage: z
                  .int32()
                  .meta({
                    description:
                      'The page number of this set of results, where the page length is set by the `count` property.',
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ description: 'A description of the query.' })
                  .exactOptional(),
                totalResults: z
                  .string()
                  .meta({
                    description: 'Estimated number of total search results. May not be accurate.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Custom search request metadata.' }),
          )
          .meta({
            description: 'Metadata representing the previous page of results, if applicable.',
          })
          .exactOptional(),
        request: z
          .array(
            z
              .object({
                count: z
                  .int32()
                  .meta({ description: 'Number of search results returned in this set.' })
                  .exactOptional(),
                cr: z
                  .string()
                  .meta({
                    description:
                      "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                  })
                  .exactOptional(),
                cx: z
                  .string()
                  .meta({
                    description:
                      'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                  })
                  .exactOptional(),
                dateRestrict: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                  })
                  .exactOptional(),
                disableCnTwTranslation: z
                  .string()
                  .meta({
                    description:
                      'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                  })
                  .exactOptional(),
                exactTerms: z
                  .string()
                  .meta({
                    description:
                      'Identifies a phrase that all documents in the search results must contain.',
                  })
                  .exactOptional(),
                excludeTerms: z
                  .string()
                  .meta({
                    description:
                      'Identifies a word or phrase that should not appear in any documents in the search results.',
                  })
                  .exactOptional(),
                fileType: z
                  .string()
                  .meta({
                    description:
                      "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                  })
                  .exactOptional(),
                filter: z
                  .string()
                  .meta({
                    description:
                      "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                  })
                  .exactOptional(),
                gl: z
                  .string()
                  .meta({
                    description:
                      'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                  })
                  .exactOptional(),
                googleHost: z
                  .string()
                  .meta({
                    description:
                      'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                  })
                  .exactOptional(),
                highRange: z
                  .string()
                  .meta({
                    description:
                      'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                  })
                  .exactOptional(),
                hl: z
                  .string()
                  .meta({
                    description:
                      'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                  })
                  .exactOptional(),
                hq: z
                  .string()
                  .meta({
                    description:
                      'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                  })
                  .exactOptional(),
                imgColorType: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                  })
                  .exactOptional(),
                imgDominantColor: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                  })
                  .exactOptional(),
                imgSize: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                  })
                  .exactOptional(),
                imgType: z
                  .string()
                  .meta({
                    description:
                      'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                  })
                  .exactOptional(),
                inputEncoding: z
                  .string()
                  .meta({ description: 'The character encoding supported for search requests.' })
                  .exactOptional(),
                language: z
                  .string()
                  .meta({ description: 'The language of the search results.' })
                  .exactOptional(),
                linkSite: z
                  .string()
                  .meta({
                    description:
                      'Specifies that all results should contain a link to a specific URL.',
                  })
                  .exactOptional(),
                lowRange: z
                  .string()
                  .meta({
                    description:
                      'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                  })
                  .exactOptional(),
                orTerms: z
                  .string()
                  .meta({
                    description:
                      'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                  })
                  .exactOptional(),
                outputEncoding: z
                  .string()
                  .meta({ description: 'The character encoding supported for search results.' })
                  .exactOptional(),
                relatedSite: z
                  .string()
                  .meta({
                    description:
                      'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                  })
                  .exactOptional(),
                rights: z
                  .string()
                  .meta({
                    description:
                      'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                  })
                  .exactOptional(),
                safe: z
                  .string()
                  .meta({
                    description:
                      'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                  })
                  .exactOptional(),
                searchTerms: z
                  .string()
                  .meta({ description: 'The search terms entered by the user.' })
                  .exactOptional(),
                searchType: z
                  .string()
                  .meta({
                    description:
                      'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                  })
                  .exactOptional(),
                siteSearch: z
                  .string()
                  .meta({ description: 'Restricts results to URLs from a specified site.' })
                  .exactOptional(),
                siteSearchFilter: z
                  .string()
                  .meta({
                    description:
                      'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                  })
                  .exactOptional(),
                sort: z
                  .string()
                  .meta({
                    description:
                      'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                  })
                  .exactOptional(),
                startIndex: z
                  .int32()
                  .meta({
                    description:
                      'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                  })
                  .exactOptional(),
                startPage: z
                  .int32()
                  .meta({
                    description:
                      'The page number of this set of results, where the page length is set by the `count` property.',
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({ description: 'A description of the query.' })
                  .exactOptional(),
                totalResults: z
                  .string()
                  .meta({
                    description: 'Estimated number of total search results. May not be accurate.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Custom search request metadata.' }),
          )
          .meta({ description: 'Metadata representing the current request.' })
          .exactOptional(),
      })
      .meta({ description: 'Query metadata for the previous, current, and next pages of results.' })
      .exactOptional(),
    searchInformation: z
      .object({
        formattedSearchTime: z
          .string()
          .meta({
            description:
              'The time taken for the server to return search results, formatted according to locale style.',
          })
          .exactOptional(),
        formattedTotalResults: z
          .string()
          .meta({
            description: 'The total number of search results, formatted according to locale style.',
          })
          .exactOptional(),
        searchTime: z
          .number()
          .meta({ description: 'The time taken for the server to return search results.' })
          .exactOptional(),
        totalResults: z
          .string()
          .meta({ description: 'The total number of search results returned by the query.' })
          .exactOptional(),
      })
      .meta({ description: 'Metadata about a search operation.' })
      .exactOptional(),
    spelling: z
      .object({
        correctedQuery: z.string().meta({ description: 'The corrected query.' }).exactOptional(),
        htmlCorrectedQuery: z
          .string()
          .meta({ description: 'The corrected query, formatted in HTML.' })
          .exactOptional(),
      })
      .meta({ description: 'Spell correction information for a query.' })
      .exactOptional(),
    url: z
      .object({
        template: z
          .string()
          .meta({
            description:
              'The actual [OpenSearch template](http://www.opensearch.org/specifications/opensearch/1.1#opensearch_url_template_syntax) for this API.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The MIME type of the OpenSearch URL template for the Custom Search JSON API.',
          })
          .exactOptional(),
      })
      .meta({ description: 'OpenSearch template and URL.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a custom search request.' })

export type Search = z.infer<typeof SearchSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getCustomsearchV1Handler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    c2coff: z.string().exactOptional(),
    cr: z.string().exactOptional(),
    cx: z.string().exactOptional(),
    dateRestrict: z.string().exactOptional(),
    exactTerms: z.string().exactOptional(),
    excludeTerms: z.string().exactOptional(),
    fileType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    gl: z.string().exactOptional(),
    googlehost: z.string().exactOptional(),
    highRange: z.string().exactOptional(),
    hl: z.string().exactOptional(),
    hq: z.string().exactOptional(),
    imgColorType: z
      .enum(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans'])
      .exactOptional(),
    imgDominantColor: z
      .enum([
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
      ])
      .exactOptional(),
    imgSize: z
      .enum(['imgSizeUndefined', 'HUGE', 'ICON', 'LARGE', 'MEDIUM', 'SMALL', 'XLARGE', 'XXLARGE'])
      .exactOptional(),
    imgType: z
      .enum(['imgTypeUndefined', 'clipart', 'face', 'lineart', 'stock', 'photo', 'animated'])
      .exactOptional(),
    linkSite: z.string().exactOptional(),
    lowRange: z.string().exactOptional(),
    lr: z.string().exactOptional(),
    num: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orTerms: z.string().exactOptional(),
    q: z.string().exactOptional(),
    relatedSite: z.string().exactOptional(),
    rights: z.string().exactOptional(),
    safe: z.enum(['safeUndefined', 'active', 'high', 'medium', 'off']).exactOptional(),
    searchType: z.enum(['searchTypeUndefined', 'image']).exactOptional(),
    siteSearch: z.string().exactOptional(),
    siteSearchFilter: z.enum(['siteSearchFilterUndefined', 'e', 'i']).exactOptional(),
    sort: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SearchSchema,
})

export const getCustomsearchV1SiterestrictHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    c2coff: z.string().exactOptional(),
    cr: z.string().exactOptional(),
    cx: z.string().exactOptional(),
    dateRestrict: z.string().exactOptional(),
    exactTerms: z.string().exactOptional(),
    excludeTerms: z.string().exactOptional(),
    fileType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    gl: z.string().exactOptional(),
    googlehost: z.string().exactOptional(),
    highRange: z.string().exactOptional(),
    hl: z.string().exactOptional(),
    hq: z.string().exactOptional(),
    imgColorType: z
      .enum(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans'])
      .exactOptional(),
    imgDominantColor: z
      .enum([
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
      ])
      .exactOptional(),
    imgSize: z
      .enum(['imgSizeUndefined', 'HUGE', 'ICON', 'LARGE', 'MEDIUM', 'SMALL', 'XLARGE', 'XXLARGE'])
      .exactOptional(),
    imgType: z
      .enum(['imgTypeUndefined', 'clipart', 'face', 'lineart', 'stock', 'photo', 'animated'])
      .exactOptional(),
    linkSite: z.string().exactOptional(),
    lowRange: z.string().exactOptional(),
    lr: z.string().exactOptional(),
    num: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orTerms: z.string().exactOptional(),
    q: z.string().exactOptional(),
    relatedSite: z.string().exactOptional(),
    rights: z.string().exactOptional(),
    safe: z.enum(['safeUndefined', 'active', 'high', 'medium', 'off']).exactOptional(),
    searchType: z.enum(['searchTypeUndefined', 'image']).exactOptional(),
    siteSearch: z.string().exactOptional(),
    siteSearchFilter: z.enum(['siteSearchFilterUndefined', 'e', 'i']).exactOptional(),
    sort: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SearchSchema,
})
