import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PromotionSchema = Schema.Struct({
  bodyLines: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        htmlTitle: Schema.optionalKey(
          Schema.String.annotate({
            description: "The block object's text in HTML, if it has text.",
          }),
        ),
        link: Schema.optionalKey(
          Schema.String.annotate({
            description: "The anchor text of the block object's link, if it has a link.",
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: "The block object's text, if it has text." }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: "The URL of the block object's link, if it has one.",
          }),
        ),
      }).annotate({ description: 'Block object belonging to a promotion.' }),
    ).annotate({ description: 'An array of block objects for this promotion.' }),
  ),
  displayLink: Schema.optionalKey(
    Schema.String.annotate({
      description: "An abridged version of this search's result URL, e.g. www.example.com.",
    }),
  ),
  htmlTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the promotion, in HTML.' }),
  ),
  image: Schema.optionalKey(
    Schema.Struct({
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: 'Image height in pixels.' }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL of the image for this promotion link.' }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: 'Image width in pixels.' }),
      ),
    }).annotate({ description: 'Image belonging to a promotion.' }),
  ),
  link: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the promotion.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the promotion.' })),
}).annotate({ description: 'Promotion result.' })

export type Promotion = Schema.Schema.Type<typeof PromotionSchema>

export const ResultSchema = Schema.Struct({
  cacheId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Indicates the ID of Google's cached version of the search result.",
    }),
  ),
  displayLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An abridged version of this search result’s URL, e.g. www.example.com.',
    }),
  ),
  fileFormat: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file format of the search result.' }),
  ),
  formattedUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL displayed after the snippet for each search result.',
    }),
  ),
  htmlFormattedUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTML-formatted URL displayed after the snippet for each search result.',
    }),
  ),
  htmlSnippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'The snippet of the search result, in HTML.' }),
  ),
  htmlTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the search result, in HTML.' }),
  ),
  image: Schema.optionalKey(
    Schema.Struct({
      byteSize: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The size of the image, in bytes.',
        }),
      ),
      contextLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'A URL pointing to the webpage hosting the image.' }),
      ),
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The height of the image, in pixels.',
        }),
      ),
      thumbnailHeight: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The height of the thumbnail image, in pixels.',
        }),
      ),
      thumbnailLink: Schema.optionalKey(
        Schema.String.annotate({ description: 'A URL to the thumbnail image.' }),
      ),
      thumbnailWidth: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The width of the thumbnail image, in pixels.',
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The width of the image, in pixels.',
        }),
      ),
    }).annotate({ description: 'Image belonging to a custom search result.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for the type of current object. For this API, it is `customsearch#result.`',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        displayName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The display name of a refinement label. This is the name you should display in your user interface.',
          }),
        ),
        label_with_op: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Refinement label and the associated refinement operation.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The name of a refinement label, which you can use to refine searches. Don't display this in your user interface; instead, use displayName.",
          }),
        ),
      }).annotate({ description: 'Refinement label associated with a custom search result.' }),
    ).annotate({ description: 'Encapsulates all information about refinement labels.' }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full URL to which the search result is pointing, e.g. http://www.example.com/foo/bar.',
    }),
  ),
  mime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of the search result.' }),
  ),
  pagemap: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Contains [PageMap](https://developers.google.com/custom-search/docs/structured_data#pagemaps) information for this search result.',
    }),
  ),
  snippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'The snippet of the search result, in plain text.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the search result, in plain text.' }),
  ),
}).annotate({ description: 'A custom search result.' })

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const SearchSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Metadata and refinements associated with the given search engine, including: * The name of the search engine that was used for the query. * A set of [facet objects](https://developers.google.com/custom-search/docs/refinements#create) (refinements) you can use for refining a search.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ResultSchema).annotate({
      description: 'The current set of custom search results.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the type of current object. For this API, it is customsearch#search.',
    }),
  ),
  promotions: Schema.optionalKey(
    Schema.Array(PromotionSchema).annotate({
      description:
        "The set of [promotions](https://developers.google.com/custom-search/docs/promotions). Present only if the custom search engine's configuration files define any promotions for the given query.",
    }),
  ),
  queries: Schema.optionalKey(
    Schema.Struct({
      nextPage: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Number of search results returned in this set.',
              }),
            ),
            cr: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
              }),
            ),
            cx: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
              }),
            ),
            dateRestrict: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
              }),
            ),
            disableCnTwTranslation: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
              }),
            ),
            exactTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Identifies a phrase that all documents in the search results must contain.',
              }),
            ),
            excludeTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Identifies a word or phrase that should not appear in any documents in the search results.',
              }),
            ),
            fileType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
              }),
            ),
            filter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
              }),
            ),
            gl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
              }),
            ),
            googleHost: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
              }),
            ),
            highRange: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
              }),
            ),
            hl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
              }),
            ),
            hq: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
              }),
            ),
            imgColorType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
              }),
            ),
            imgDominantColor: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
              }),
            ),
            imgSize: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
              }),
            ),
            imgType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
              }),
            ),
            inputEncoding: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The character encoding supported for search requests.',
              }),
            ),
            language: Schema.optionalKey(
              Schema.String.annotate({ description: 'The language of the search results.' }),
            ),
            linkSite: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Specifies that all results should contain a link to a specific URL.',
              }),
            ),
            lowRange: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
              }),
            ),
            orTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
              }),
            ),
            outputEncoding: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The character encoding supported for search results.',
              }),
            ),
            relatedSite: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
              }),
            ),
            rights: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
              }),
            ),
            safe: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
              }),
            ),
            searchTerms: Schema.optionalKey(
              Schema.String.annotate({ description: 'The search terms entered by the user.' }),
            ),
            searchType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
              }),
            ),
            siteSearch: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Restricts results to URLs from a specified site.',
              }),
            ),
            siteSearchFilter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
              }),
            ),
            sort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
              }),
            ),
            startIndex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
              }),
            ),
            startPage: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The page number of this set of results, where the page length is set by the `count` property.',
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'A description of the query.' }),
            ),
            totalResults: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Estimated number of total search results. May not be accurate.',
              }),
            ),
          }).annotate({ description: 'Custom search request metadata.' }),
        ).annotate({
          description: 'Metadata representing the next page of results, if applicable.',
        }),
      ),
      previousPage: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Number of search results returned in this set.',
              }),
            ),
            cr: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
              }),
            ),
            cx: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
              }),
            ),
            dateRestrict: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
              }),
            ),
            disableCnTwTranslation: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
              }),
            ),
            exactTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Identifies a phrase that all documents in the search results must contain.',
              }),
            ),
            excludeTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Identifies a word or phrase that should not appear in any documents in the search results.',
              }),
            ),
            fileType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
              }),
            ),
            filter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
              }),
            ),
            gl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
              }),
            ),
            googleHost: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
              }),
            ),
            highRange: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
              }),
            ),
            hl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
              }),
            ),
            hq: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
              }),
            ),
            imgColorType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
              }),
            ),
            imgDominantColor: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
              }),
            ),
            imgSize: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
              }),
            ),
            imgType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
              }),
            ),
            inputEncoding: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The character encoding supported for search requests.',
              }),
            ),
            language: Schema.optionalKey(
              Schema.String.annotate({ description: 'The language of the search results.' }),
            ),
            linkSite: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Specifies that all results should contain a link to a specific URL.',
              }),
            ),
            lowRange: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
              }),
            ),
            orTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
              }),
            ),
            outputEncoding: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The character encoding supported for search results.',
              }),
            ),
            relatedSite: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
              }),
            ),
            rights: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
              }),
            ),
            safe: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
              }),
            ),
            searchTerms: Schema.optionalKey(
              Schema.String.annotate({ description: 'The search terms entered by the user.' }),
            ),
            searchType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
              }),
            ),
            siteSearch: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Restricts results to URLs from a specified site.',
              }),
            ),
            siteSearchFilter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
              }),
            ),
            sort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
              }),
            ),
            startIndex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
              }),
            ),
            startPage: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The page number of this set of results, where the page length is set by the `count` property.',
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'A description of the query.' }),
            ),
            totalResults: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Estimated number of total search results. May not be accurate.',
              }),
            ),
          }).annotate({ description: 'Custom search request metadata.' }),
        ).annotate({
          description: 'Metadata representing the previous page of results, if applicable.',
        }),
      ),
      request: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Number of search results returned in this set.',
              }),
            ),
            cr: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
              }),
            ),
            cx: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
              }),
            ),
            dateRestrict: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
              }),
            ),
            disableCnTwTranslation: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
              }),
            ),
            exactTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Identifies a phrase that all documents in the search results must contain.',
              }),
            ),
            excludeTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Identifies a word or phrase that should not appear in any documents in the search results.',
              }),
            ),
            fileType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
              }),
            ),
            filter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
              }),
            ),
            gl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
              }),
            ),
            googleHost: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
              }),
            ),
            highRange: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
              }),
            ),
            hl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
              }),
            ),
            hq: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
              }),
            ),
            imgColorType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
              }),
            ),
            imgDominantColor: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
              }),
            ),
            imgSize: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
              }),
            ),
            imgType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
              }),
            ),
            inputEncoding: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The character encoding supported for search requests.',
              }),
            ),
            language: Schema.optionalKey(
              Schema.String.annotate({ description: 'The language of the search results.' }),
            ),
            linkSite: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Specifies that all results should contain a link to a specific URL.',
              }),
            ),
            lowRange: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
              }),
            ),
            orTerms: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
              }),
            ),
            outputEncoding: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The character encoding supported for search results.',
              }),
            ),
            relatedSite: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
              }),
            ),
            rights: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
              }),
            ),
            safe: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
              }),
            ),
            searchTerms: Schema.optionalKey(
              Schema.String.annotate({ description: 'The search terms entered by the user.' }),
            ),
            searchType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
              }),
            ),
            siteSearch: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Restricts results to URLs from a specified site.',
              }),
            ),
            siteSearchFilter: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
              }),
            ),
            sort: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
              }),
            ),
            startIndex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
              }),
            ),
            startPage: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The page number of this set of results, where the page length is set by the `count` property.',
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'A description of the query.' }),
            ),
            totalResults: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Estimated number of total search results. May not be accurate.',
              }),
            ),
          }).annotate({ description: 'Custom search request metadata.' }),
        ).annotate({ description: 'Metadata representing the current request.' }),
      ),
    }).annotate({
      description: 'Query metadata for the previous, current, and next pages of results.',
    }),
  ),
  searchInformation: Schema.optionalKey(
    Schema.Struct({
      formattedSearchTime: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The time taken for the server to return search results, formatted according to locale style.',
        }),
      ),
      formattedTotalResults: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The total number of search results, formatted according to locale style.',
        }),
      ),
      searchTime: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The time taken for the server to return search results.',
        }),
      ),
      totalResults: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The total number of search results returned by the query.',
        }),
      ),
    }).annotate({ description: 'Metadata about a search operation.' }),
  ),
  spelling: Schema.optionalKey(
    Schema.Struct({
      correctedQuery: Schema.optionalKey(
        Schema.String.annotate({ description: 'The corrected query.' }),
      ),
      htmlCorrectedQuery: Schema.optionalKey(
        Schema.String.annotate({ description: 'The corrected query, formatted in HTML.' }),
      ),
    }).annotate({ description: 'Spell correction information for a query.' }),
  ),
  url: Schema.optionalKey(
    Schema.Struct({
      template: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The actual [OpenSearch template](http://www.opensearch.org/specifications/opensearch/1.1#opensearch_url_template_syntax) for this API.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The MIME type of the OpenSearch URL template for the Custom Search JSON API.',
        }),
      ),
    }).annotate({ description: 'OpenSearch template and URL.' }),
  ),
}).annotate({ description: 'Response to a custom search request.' })

export type Search = Schema.Schema.Type<typeof SearchSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getCustomsearchV1Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      c2coff: Schema.optionalKey(Schema.String),
      cr: Schema.optionalKey(Schema.String),
      cx: Schema.optionalKey(Schema.String),
      dateRestrict: Schema.optionalKey(Schema.String),
      exactTerms: Schema.optionalKey(Schema.String),
      excludeTerms: Schema.optionalKey(Schema.String),
      fileType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      gl: Schema.optionalKey(Schema.String),
      googlehost: Schema.optionalKey(Schema.String),
      highRange: Schema.optionalKey(Schema.String),
      hl: Schema.optionalKey(Schema.String),
      hq: Schema.optionalKey(Schema.String),
      imgColorType: Schema.optionalKey(
        Schema.Literals(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans']),
      ),
      imgDominantColor: Schema.optionalKey(
        Schema.Literals([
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
      ),
      imgSize: Schema.optionalKey(
        Schema.Literals([
          'imgSizeUndefined',
          'HUGE',
          'ICON',
          'LARGE',
          'MEDIUM',
          'SMALL',
          'XLARGE',
          'XXLARGE',
        ]),
      ),
      imgType: Schema.optionalKey(
        Schema.Literals([
          'imgTypeUndefined',
          'clipart',
          'face',
          'lineart',
          'stock',
          'photo',
          'animated',
        ]),
      ),
      linkSite: Schema.optionalKey(Schema.String),
      lowRange: Schema.optionalKey(Schema.String),
      lr: Schema.optionalKey(Schema.String),
      num: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      orTerms: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      relatedSite: Schema.optionalKey(Schema.String),
      rights: Schema.optionalKey(Schema.String),
      safe: Schema.optionalKey(
        Schema.Literals(['safeUndefined', 'active', 'high', 'medium', 'off']),
      ),
      searchType: Schema.optionalKey(Schema.Literals(['searchTypeUndefined', 'image'])),
      siteSearch: Schema.optionalKey(Schema.String),
      siteSearchFilter: Schema.optionalKey(
        Schema.Literals(['siteSearchFilterUndefined', 'e', 'i']),
      ),
      sort: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchSchema),
})

export const getCustomsearchV1SiterestrictHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      c2coff: Schema.optionalKey(Schema.String),
      cr: Schema.optionalKey(Schema.String),
      cx: Schema.optionalKey(Schema.String),
      dateRestrict: Schema.optionalKey(Schema.String),
      exactTerms: Schema.optionalKey(Schema.String),
      excludeTerms: Schema.optionalKey(Schema.String),
      fileType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      gl: Schema.optionalKey(Schema.String),
      googlehost: Schema.optionalKey(Schema.String),
      highRange: Schema.optionalKey(Schema.String),
      hl: Schema.optionalKey(Schema.String),
      hq: Schema.optionalKey(Schema.String),
      imgColorType: Schema.optionalKey(
        Schema.Literals(['imgColorTypeUndefined', 'mono', 'gray', 'color', 'trans']),
      ),
      imgDominantColor: Schema.optionalKey(
        Schema.Literals([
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
      ),
      imgSize: Schema.optionalKey(
        Schema.Literals([
          'imgSizeUndefined',
          'HUGE',
          'ICON',
          'LARGE',
          'MEDIUM',
          'SMALL',
          'XLARGE',
          'XXLARGE',
        ]),
      ),
      imgType: Schema.optionalKey(
        Schema.Literals([
          'imgTypeUndefined',
          'clipart',
          'face',
          'lineart',
          'stock',
          'photo',
          'animated',
        ]),
      ),
      linkSite: Schema.optionalKey(Schema.String),
      lowRange: Schema.optionalKey(Schema.String),
      lr: Schema.optionalKey(Schema.String),
      num: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      orTerms: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      relatedSite: Schema.optionalKey(Schema.String),
      rights: Schema.optionalKey(Schema.String),
      safe: Schema.optionalKey(
        Schema.Literals(['safeUndefined', 'active', 'high', 'medium', 'off']),
      ),
      searchType: Schema.optionalKey(Schema.Literals(['searchTypeUndefined', 'image'])),
      siteSearch: Schema.optionalKey(Schema.String),
      siteSearchFilter: Schema.optionalKey(
        Schema.Literals(['siteSearchFilterUndefined', 'e', 'i']),
      ),
      sort: Schema.optionalKey(Schema.String),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchSchema),
})
