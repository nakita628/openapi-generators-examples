import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PromotionSchema = Type.Object(
  {
    bodyLines: Type.Optional(
      Type.Array(
        Type.Object(
          {
            htmlTitle: Type.Optional(
              Type.String({ description: "The block object's text in HTML, if it has text." }),
            ),
            link: Type.Optional(
              Type.String({
                description: "The anchor text of the block object's link, if it has a link.",
              }),
            ),
            title: Type.Optional(
              Type.String({ description: "The block object's text, if it has text." }),
            ),
            url: Type.Optional(
              Type.String({ description: "The URL of the block object's link, if it has one." }),
            ),
          },
          { description: 'Block object belonging to a promotion.' },
        ),
        { description: 'An array of block objects for this promotion.' },
      ),
    ),
    displayLink: Type.Optional(
      Type.String({
        description: "An abridged version of this search's result URL, e.g. www.example.com.",
      }),
    ),
    htmlTitle: Type.Optional(Type.String({ description: 'The title of the promotion, in HTML.' })),
    image: Type.Optional(
      Type.Object(
        {
          height: Type.Optional(Type.Integer({ description: 'Image height in pixels.' })),
          source: Type.Optional(
            Type.String({ description: 'URL of the image for this promotion link.' }),
          ),
          width: Type.Optional(Type.Integer({ description: 'Image width in pixels.' })),
        },
        { description: 'Image belonging to a promotion.' },
      ),
    ),
    link: Type.Optional(Type.String({ description: 'The URL of the promotion.' })),
    title: Type.Optional(Type.String({ description: 'The title of the promotion.' })),
  },
  { ref: 'Promotion', description: 'Promotion result.' },
)

export type Promotion = Static<typeof PromotionSchema>

export const ResultSchema = Type.Object(
  {
    cacheId: Type.Optional(
      Type.String({
        description: "Indicates the ID of Google's cached version of the search result.",
      }),
    ),
    displayLink: Type.Optional(
      Type.String({
        description: 'An abridged version of this search result’s URL, e.g. www.example.com.',
      }),
    ),
    fileFormat: Type.Optional(
      Type.String({ description: 'The file format of the search result.' }),
    ),
    formattedUrl: Type.Optional(
      Type.String({ description: 'The URL displayed after the snippet for each search result.' }),
    ),
    htmlFormattedUrl: Type.Optional(
      Type.String({
        description: 'The HTML-formatted URL displayed after the snippet for each search result.',
      }),
    ),
    htmlSnippet: Type.Optional(
      Type.String({ description: 'The snippet of the search result, in HTML.' }),
    ),
    htmlTitle: Type.Optional(
      Type.String({ description: 'The title of the search result, in HTML.' }),
    ),
    image: Type.Optional(
      Type.Object(
        {
          byteSize: Type.Optional(
            Type.Integer({ description: 'The size of the image, in bytes.' }),
          ),
          contextLink: Type.Optional(
            Type.String({ description: 'A URL pointing to the webpage hosting the image.' }),
          ),
          height: Type.Optional(
            Type.Integer({ description: 'The height of the image, in pixels.' }),
          ),
          thumbnailHeight: Type.Optional(
            Type.Integer({ description: 'The height of the thumbnail image, in pixels.' }),
          ),
          thumbnailLink: Type.Optional(
            Type.String({ description: 'A URL to the thumbnail image.' }),
          ),
          thumbnailWidth: Type.Optional(
            Type.Integer({ description: 'The width of the thumbnail image, in pixels.' }),
          ),
          width: Type.Optional(Type.Integer({ description: 'The width of the image, in pixels.' })),
        },
        { description: 'Image belonging to a custom search result.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'A unique identifier for the type of current object. For this API, it is `customsearch#result.`',
      }),
    ),
    labels: Type.Optional(
      Type.Array(
        Type.Object(
          {
            displayName: Type.Optional(
              Type.String({
                description:
                  'The display name of a refinement label. This is the name you should display in your user interface.',
              }),
            ),
            label_with_op: Type.Optional(
              Type.String({
                description: 'Refinement label and the associated refinement operation.',
              }),
            ),
            name: Type.Optional(
              Type.String({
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
    link: Type.Optional(
      Type.String({
        description:
          'The full URL to which the search result is pointing, e.g. http://www.example.com/foo/bar.',
      }),
    ),
    mime: Type.Optional(Type.String({ description: 'The MIME type of the search result.' })),
    pagemap: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Contains [PageMap](https://developers.google.com/custom-search/docs/structured_data#pagemaps) information for this search result.',
      }),
    ),
    snippet: Type.Optional(
      Type.String({ description: 'The snippet of the search result, in plain text.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the search result, in plain text.' }),
    ),
  },
  { ref: 'Result', description: 'A custom search result.' },
)

export type Result = Static<typeof ResultSchema>

export const SearchSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Metadata and refinements associated with the given search engine, including: * The name of the search engine that was used for the query. * A set of [facet objects](https://developers.google.com/custom-search/docs/refinements#create) (refinements) you can use for refining a search.',
      }),
    ),
    items: Type.Optional(
      Type.Array(ResultSchema, { description: 'The current set of custom search results.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the type of current object. For this API, it is customsearch#search.',
      }),
    ),
    promotions: Type.Optional(
      Type.Array(PromotionSchema, {
        description:
          "The set of [promotions](https://developers.google.com/custom-search/docs/promotions). Present only if the custom search engine's configuration files define any promotions for the given query.",
      }),
    ),
    queries: Type.Optional(
      Type.Object(
        {
          nextPage: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  count: Type.Optional(
                    Type.Integer({ description: 'Number of search results returned in this set.' }),
                  ),
                  cr: Type.Optional(
                    Type.String({
                      description:
                        "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                    }),
                  ),
                  cx: Type.Optional(
                    Type.String({
                      description:
                        'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                    }),
                  ),
                  dateRestrict: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                    }),
                  ),
                  disableCnTwTranslation: Type.Optional(
                    Type.String({
                      description:
                        'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                    }),
                  ),
                  exactTerms: Type.Optional(
                    Type.String({
                      description:
                        'Identifies a phrase that all documents in the search results must contain.',
                    }),
                  ),
                  excludeTerms: Type.Optional(
                    Type.String({
                      description:
                        'Identifies a word or phrase that should not appear in any documents in the search results.',
                    }),
                  ),
                  fileType: Type.Optional(
                    Type.String({
                      description:
                        "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                    }),
                  ),
                  filter: Type.Optional(
                    Type.String({
                      description:
                        "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                    }),
                  ),
                  gl: Type.Optional(
                    Type.String({
                      description:
                        'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                    }),
                  ),
                  googleHost: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                    }),
                  ),
                  highRange: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  hl: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                    }),
                  ),
                  hq: Type.Optional(
                    Type.String({
                      description:
                        'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                    }),
                  ),
                  imgColorType: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                    }),
                  ),
                  imgDominantColor: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                    }),
                  ),
                  imgSize: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                    }),
                  ),
                  imgType: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                    }),
                  ),
                  inputEncoding: Type.Optional(
                    Type.String({
                      description: 'The character encoding supported for search requests.',
                    }),
                  ),
                  language: Type.Optional(
                    Type.String({ description: 'The language of the search results.' }),
                  ),
                  linkSite: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that all results should contain a link to a specific URL.',
                    }),
                  ),
                  lowRange: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  orTerms: Type.Optional(
                    Type.String({
                      description:
                        'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                    }),
                  ),
                  outputEncoding: Type.Optional(
                    Type.String({
                      description: 'The character encoding supported for search results.',
                    }),
                  ),
                  relatedSite: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                    }),
                  ),
                  rights: Type.Optional(
                    Type.String({
                      description:
                        'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                    }),
                  ),
                  safe: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                    }),
                  ),
                  searchTerms: Type.Optional(
                    Type.String({ description: 'The search terms entered by the user.' }),
                  ),
                  searchType: Type.Optional(
                    Type.String({
                      description:
                        'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                    }),
                  ),
                  siteSearch: Type.Optional(
                    Type.String({
                      description: 'Restricts results to URLs from a specified site.',
                    }),
                  ),
                  siteSearchFilter: Type.Optional(
                    Type.String({
                      description:
                        'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                    }),
                  ),
                  sort: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                    }),
                  ),
                  startIndex: Type.Optional(
                    Type.Integer({
                      description:
                        'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                    }),
                  ),
                  startPage: Type.Optional(
                    Type.Integer({
                      description:
                        'The page number of this set of results, where the page length is set by the `count` property.',
                    }),
                  ),
                  title: Type.Optional(Type.String({ description: 'A description of the query.' })),
                  totalResults: Type.Optional(
                    Type.String({
                      description: 'Estimated number of total search results. May not be accurate.',
                    }),
                  ),
                },
                { description: 'Custom search request metadata.' },
              ),
              { description: 'Metadata representing the next page of results, if applicable.' },
            ),
          ),
          previousPage: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  count: Type.Optional(
                    Type.Integer({ description: 'Number of search results returned in this set.' }),
                  ),
                  cr: Type.Optional(
                    Type.String({
                      description:
                        "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                    }),
                  ),
                  cx: Type.Optional(
                    Type.String({
                      description:
                        'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                    }),
                  ),
                  dateRestrict: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                    }),
                  ),
                  disableCnTwTranslation: Type.Optional(
                    Type.String({
                      description:
                        'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                    }),
                  ),
                  exactTerms: Type.Optional(
                    Type.String({
                      description:
                        'Identifies a phrase that all documents in the search results must contain.',
                    }),
                  ),
                  excludeTerms: Type.Optional(
                    Type.String({
                      description:
                        'Identifies a word or phrase that should not appear in any documents in the search results.',
                    }),
                  ),
                  fileType: Type.Optional(
                    Type.String({
                      description:
                        "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                    }),
                  ),
                  filter: Type.Optional(
                    Type.String({
                      description:
                        "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                    }),
                  ),
                  gl: Type.Optional(
                    Type.String({
                      description:
                        'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                    }),
                  ),
                  googleHost: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                    }),
                  ),
                  highRange: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  hl: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                    }),
                  ),
                  hq: Type.Optional(
                    Type.String({
                      description:
                        'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                    }),
                  ),
                  imgColorType: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                    }),
                  ),
                  imgDominantColor: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                    }),
                  ),
                  imgSize: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                    }),
                  ),
                  imgType: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                    }),
                  ),
                  inputEncoding: Type.Optional(
                    Type.String({
                      description: 'The character encoding supported for search requests.',
                    }),
                  ),
                  language: Type.Optional(
                    Type.String({ description: 'The language of the search results.' }),
                  ),
                  linkSite: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that all results should contain a link to a specific URL.',
                    }),
                  ),
                  lowRange: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  orTerms: Type.Optional(
                    Type.String({
                      description:
                        'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                    }),
                  ),
                  outputEncoding: Type.Optional(
                    Type.String({
                      description: 'The character encoding supported for search results.',
                    }),
                  ),
                  relatedSite: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                    }),
                  ),
                  rights: Type.Optional(
                    Type.String({
                      description:
                        'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                    }),
                  ),
                  safe: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                    }),
                  ),
                  searchTerms: Type.Optional(
                    Type.String({ description: 'The search terms entered by the user.' }),
                  ),
                  searchType: Type.Optional(
                    Type.String({
                      description:
                        'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                    }),
                  ),
                  siteSearch: Type.Optional(
                    Type.String({
                      description: 'Restricts results to URLs from a specified site.',
                    }),
                  ),
                  siteSearchFilter: Type.Optional(
                    Type.String({
                      description:
                        'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                    }),
                  ),
                  sort: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                    }),
                  ),
                  startIndex: Type.Optional(
                    Type.Integer({
                      description:
                        'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                    }),
                  ),
                  startPage: Type.Optional(
                    Type.Integer({
                      description:
                        'The page number of this set of results, where the page length is set by the `count` property.',
                    }),
                  ),
                  title: Type.Optional(Type.String({ description: 'A description of the query.' })),
                  totalResults: Type.Optional(
                    Type.String({
                      description: 'Estimated number of total search results. May not be accurate.',
                    }),
                  ),
                },
                { description: 'Custom search request metadata.' },
              ),
              { description: 'Metadata representing the previous page of results, if applicable.' },
            ),
          ),
          request: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  count: Type.Optional(
                    Type.Integer({ description: 'Number of search results returned in this set.' }),
                  ),
                  cr: Type.Optional(
                    Type.String({
                      description:
                        "Restricts search results to documents originating in a particular country. You may use [Boolean operators](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) in the `cr` parameter's value. Google WebSearch determines the country of a document by analyzing the following: * The top-level domain (TLD) of the document's URL. * The geographic location of the web server's IP address. See [Country (cr) Parameter Values](https://developers.google.com/custom-search/docs/json_api_reference#countryCollections) for a list of valid values for this parameter.",
                    }),
                  ),
                  cx: Type.Optional(
                    Type.String({
                      description:
                        'The identifier of an engine created using the Programmable Search Engine [Control Panel](https://programmablesearchengine.google.com/). This is a custom property not defined in the OpenSearch spec. This parameter is **required**.',
                    }),
                  ),
                  dateRestrict: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to URLs based on date. Supported values include: * `d[number]`: requests results from the specified number of past days. * `w[number]`: requests results from the specified number of past weeks. * `m[number]`: requests results from the specified number of past months. * `y[number]`: requests results from the specified number of past years.',
                    }),
                  ),
                  disableCnTwTranslation: Type.Optional(
                    Type.String({
                      description:
                        'Enables or disables the [Simplified and Traditional Chinese Search](https://developers.google.com/custom-search/docs/json_api_reference#chineseSearch) feature. Supported values are: * `0`: enabled (default) * `1`: disabled',
                    }),
                  ),
                  exactTerms: Type.Optional(
                    Type.String({
                      description:
                        'Identifies a phrase that all documents in the search results must contain.',
                    }),
                  ),
                  excludeTerms: Type.Optional(
                    Type.String({
                      description:
                        'Identifies a word or phrase that should not appear in any documents in the search results.',
                    }),
                  ),
                  fileType: Type.Optional(
                    Type.String({
                      description:
                        "Restricts results to files of a specified extension. Filetypes supported by Google include: * Adobe Portable Document Format (`pdf`) * Adobe PostScript (`ps`) * Lotus 1-2-3 (`wk1`, `wk2`, `wk3`, `wk4`, `wk5`, `wki`, `wks`, `wku`) * Lotus WordPro (`lwp`) * Macwrite (`mw`) * Microsoft Excel (`xls`) * Microsoft PowerPoint (`ppt`) * Microsoft Word (`doc`) * Microsoft Works (`wks`, `wps`, `wdb`) * Microsoft Write (`wri`) * Rich Text Format (`rtf`) * Shockwave Flash (`swf`) * Text (`ans`, `txt`). Additional filetypes may be added in the future. An up-to-date list can always be found in Google's [file type FAQ](https://support.google.com/webmasters/answer/35287).",
                    }),
                  ),
                  filter: Type.Optional(
                    Type.String({
                      description:
                        "Activates or deactivates the automatic filtering of Google search results. See [Automatic Filtering](https://developers.google.com/custom-search/docs/json_api_reference#automaticFiltering) for more information about Google's search results filters. Valid values for this parameter are: * `0`: Disabled * `1`: Enabled (default) **Note**: By default, Google applies filtering to all search results to improve the quality of those results.",
                    }),
                  ),
                  gl: Type.Optional(
                    Type.String({
                      description:
                        'Boosts search results whose country of origin matches the parameter value. See [Country Codes](https://developers.google.com/custom-search/docs/json_api_reference#countryCodes) for a list of valid values. Specifying a `gl` parameter value in WebSearch requests should improve the relevance of results. This is particularly true for international customers and, even more specifically, for customers in English-speaking countries other than the United States.',
                    }),
                  ),
                  googleHost: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the Google domain (for example, google.com, google.de, or google.fr) to which the search should be limited.',
                    }),
                  ),
                  highRange: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the ending value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  hl: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the interface language (host language) of your user interface. Explicitly setting this parameter improves the performance and the quality of your search results. See the [Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#wsInterfaceLanguages) section of [Internationalizing Queries and Results Presentation](https://developers.google.com/custom-search/docs/json_api_reference#wsInternationalizing) for more information, and [Supported Interface Languages](https://developers.google.com/custom-search/docs/json_api_reference#interfaceLanguages) for a list of supported languages.',
                    }),
                  ),
                  hq: Type.Optional(
                    Type.String({
                      description:
                        'Appends the specified query terms to the query, as if they were combined with a logical `AND` operator.',
                    }),
                  ),
                  imgColorType: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified color type. Supported values are: * `mono` (black and white) * `gray` (grayscale) * `color` (color)',
                    }),
                  ),
                  imgDominantColor: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images with a specific dominant color. Supported values are: * `red` * `orange` * `yellow` * `green` * `teal` * `blue` * `purple` * `pink` * `white` * `gray` * `black` * `brown`',
                    }),
                  ),
                  imgSize: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified size. Supported values are: * `icon` (small) * `small | medium | large | xlarge` (medium) * `xxlarge` (large) * `huge` (extra-large)',
                    }),
                  ),
                  imgType: Type.Optional(
                    Type.String({
                      description:
                        'Restricts results to images of a specified type. Supported values are: * `clipart` (Clip art) * `face` (Face) * `lineart` (Line drawing) * `photo` (Photo) * `animated` (Animated) * `stock` (Stock)',
                    }),
                  ),
                  inputEncoding: Type.Optional(
                    Type.String({
                      description: 'The character encoding supported for search requests.',
                    }),
                  ),
                  language: Type.Optional(
                    Type.String({ description: 'The language of the search results.' }),
                  ),
                  linkSite: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that all results should contain a link to a specific URL.',
                    }),
                  ),
                  lowRange: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the starting value for a search range. Use `cse:lowRange` and `cse:highrange` to append an inclusive search range of `lowRange...highRange` to the query.',
                    }),
                  ),
                  orTerms: Type.Optional(
                    Type.String({
                      description:
                        'Provides additional search terms to check for in a document, where each document in the search results must contain at least one of the additional search terms. You can also use the [Boolean OR](https://developers.google.com/custom-search/docs/json_api_reference#BooleanOrSearch) query term for this type of query.',
                    }),
                  ),
                  outputEncoding: Type.Optional(
                    Type.String({
                      description: 'The character encoding supported for search results.',
                    }),
                  ),
                  relatedSite: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that all search results should be pages that are related to the specified URL. The parameter value should be a URL.',
                    }),
                  ),
                  rights: Type.Optional(
                    Type.String({
                      description:
                        'Filters based on licensing. Supported values include: * `cc_publicdomain` * `cc_attribute` * `cc_sharealike` * `cc_noncommercial` * `cc_nonderived`',
                    }),
                  ),
                  safe: Type.Optional(
                    Type.String({
                      description:
                        'Specifies the [SafeSearch level](https://developers.google.com/custom-search/docs/json_api_reference#safeSearchLevels) used for filtering out adult results. This is a custom property not defined in the OpenSearch spec. Valid parameter values are: * `"off"`: Disable SafeSearch * `"active"`: Enable SafeSearch',
                    }),
                  ),
                  searchTerms: Type.Optional(
                    Type.String({ description: 'The search terms entered by the user.' }),
                  ),
                  searchType: Type.Optional(
                    Type.String({
                      description:
                        'Allowed values are `web` or `image`. If unspecified, results are limited to webpages.',
                    }),
                  ),
                  siteSearch: Type.Optional(
                    Type.String({
                      description: 'Restricts results to URLs from a specified site.',
                    }),
                  ),
                  siteSearchFilter: Type.Optional(
                    Type.String({
                      description:
                        'Specifies whether to include or exclude results from the site named in the `sitesearch` parameter. Supported values are: * `i`: include content from site * `e`: exclude content from site',
                    }),
                  ),
                  sort: Type.Optional(
                    Type.String({
                      description:
                        'Specifies that results should be sorted according to the specified expression. For example, sort by date.',
                    }),
                  ),
                  startIndex: Type.Optional(
                    Type.Integer({
                      description:
                        'The index of the current set of search results into the total set of results, where the index of the first result is 1.',
                    }),
                  ),
                  startPage: Type.Optional(
                    Type.Integer({
                      description:
                        'The page number of this set of results, where the page length is set by the `count` property.',
                    }),
                  ),
                  title: Type.Optional(Type.String({ description: 'A description of the query.' })),
                  totalResults: Type.Optional(
                    Type.String({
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
    searchInformation: Type.Optional(
      Type.Object(
        {
          formattedSearchTime: Type.Optional(
            Type.String({
              description:
                'The time taken for the server to return search results, formatted according to locale style.',
            }),
          ),
          formattedTotalResults: Type.Optional(
            Type.String({
              description:
                'The total number of search results, formatted according to locale style.',
            }),
          ),
          searchTime: Type.Optional(
            Type.Number({ description: 'The time taken for the server to return search results.' }),
          ),
          totalResults: Type.Optional(
            Type.String({
              description: 'The total number of search results returned by the query.',
            }),
          ),
        },
        { description: 'Metadata about a search operation.' },
      ),
    ),
    spelling: Type.Optional(
      Type.Object(
        {
          correctedQuery: Type.Optional(Type.String({ description: 'The corrected query.' })),
          htmlCorrectedQuery: Type.Optional(
            Type.String({ description: 'The corrected query, formatted in HTML.' }),
          ),
        },
        { description: 'Spell correction information for a query.' },
      ),
    ),
    url: Type.Optional(
      Type.Object(
        {
          template: Type.Optional(
            Type.String({
              description:
                'The actual [OpenSearch template](http://www.opensearch.org/specifications/opensearch/1.1#opensearch_url_template_syntax) for this API.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'The MIME type of the OpenSearch URL template for the Custom Search JSON API.',
            }),
          ),
        },
        { description: 'OpenSearch template and URL.' },
      ),
    ),
  },
  { ref: 'Search', description: 'Response to a custom search request.' },
)

export type Search = Static<typeof SearchSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
