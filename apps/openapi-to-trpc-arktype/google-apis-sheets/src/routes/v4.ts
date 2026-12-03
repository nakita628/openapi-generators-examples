import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppendValuesResponseSchema,
  BatchClearValuesByDataFilterResponseSchema,
  BatchClearValuesResponseSchema,
  BatchGetValuesByDataFilterResponseSchema,
  BatchGetValuesResponseSchema,
  BatchUpdateSpreadsheetResponseSchema,
  BatchUpdateValuesByDataFilterResponseSchema,
  BatchUpdateValuesResponseSchema,
  ClearValuesResponseSchema,
  DataFilterSchema,
  DataFilterValueRangeSchema,
  DataSourceRefreshScheduleSchema,
  DataSourceSchema,
  DeveloperMetadataSchema,
  NamedRangeSchema,
  RequestSchema,
  SearchDeveloperMetadataResponseSchema,
  SheetPropertiesSchema,
  SheetSchema,
  SpreadsheetPropertiesSchema,
  SpreadsheetSchema,
  UpdateValuesResponseSchema,
  ValueRangeSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  postV4Spreadsheets: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'dataSourceSchedules?': type(DataSourceRefreshScheduleSchema)
          .array()
          .describe('Output only. A list of data source refresh schedules.'),
        'dataSources?': type(DataSourceSchema)
          .array()
          .describe('A list of external data sources connected with the spreadsheet.'),
        'developerMetadata?': type(DeveloperMetadataSchema)
          .array()
          .describe('The developer metadata associated with a spreadsheet.'),
        'namedRanges?': type(NamedRangeSchema)
          .array()
          .describe('The named ranges defined in a spreadsheet.'),
        'properties?': SpreadsheetPropertiesSchema.describe('Overall properties of a spreadsheet.'),
        'sheets?': type(SheetSchema).array().describe('The sheets that are part of a spreadsheet.'),
        'spreadsheetId?': type('string').describe(
          'The ID of the spreadsheet. This field is read-only.',
        ),
        'spreadsheetUrl?': type('string').describe(
          'The url of the spreadsheet. This field is read-only.',
        ),
      }),
    )
    .output(SpreadsheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'includeGridData?': 'boolean',
        'ranges?': 'string[]',
      }),
    )
    .output(SpreadsheetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        metadataId: 'number.integer',
      }),
    )
    .output(DeveloperMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'dataFilters?': type(DataFilterSchema)
          .array()
          .describe(
            'The data filters describing the criteria used to determine which DeveloperMetadata entries to return. DeveloperMetadata matching any of the specified filters are included in the response.',
          ),
      }),
    )
    .output(SearchDeveloperMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyTo: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        sheetId: 'number.integer',
        'destinationSpreadsheetId?': type('string').describe(
          'The ID of the spreadsheet to copy the sheet to.',
        ),
      }),
    )
    .output(SheetPropertiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdValuesRange: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        range: 'string',
        'dateTimeRenderOption?': "'SERIAL_NUMBER' | 'FORMATTED_STRING'",
        'majorDimension?': "'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'",
        'valueRenderOption?': "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
      }),
    )
    .output(ValueRangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SpreadsheetsSpreadsheetIdValuesRange: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        range: 'string',
        'includeValuesInResponse?': 'boolean',
        'responseDateTimeRenderOption?': "'SERIAL_NUMBER' | 'FORMATTED_STRING'",
        'responseValueRenderOption?': "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
        'valueInputOption?': "'INPUT_VALUE_OPTION_UNSPECIFIED' | 'RAW' | 'USER_ENTERED'",
        'majorDimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
          'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
        ),
        'values?': type('unknown[][]').describe(
          'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
        ),
      }),
    )
    .output(UpdateValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesRangeAppend: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        range: 'string',
        'includeValuesInResponse?': 'boolean',
        'insertDataOption?': "'OVERWRITE' | 'INSERT_ROWS'",
        'responseDateTimeRenderOption?': "'SERIAL_NUMBER' | 'FORMATTED_STRING'",
        'responseValueRenderOption?': "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
        'valueInputOption?': "'INPUT_VALUE_OPTION_UNSPECIFIED' | 'RAW' | 'USER_ENTERED'",
        'majorDimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
          'The major dimension of the values. For output, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then requesting `range=A1:B2,majorDimension=ROWS` will return `[[1,2],[3,4]]`, whereas requesting `range=A1:B2,majorDimension=COLUMNS` will return `[[1,3],[2,4]]`. For input, with `range=A1:B2,majorDimension=ROWS` then `[[1,2],[3,4]]` will set `A1=1,B1=2,A2=3,B2=4`. With `range=A1:B2,majorDimension=COLUMNS` then `[[1,2],[3,4]]` will set `A1=1,B1=3,A2=2,B2=4`. When writing, if this field is not set, it defaults to ROWS.',
        ),
        'values?': type('unknown[][]').describe(
          'The data that was read or to be written. This is an array of arrays, the outer array representing all the data and each inner array representing a major dimension. Each item in the inner array corresponds with one cell. For output, empty trailing rows and columns will not be included. For input, supported value types are: bool, string, and double. Null values will be skipped. To set a cell to an empty value, set the string value to an empty string.',
        ),
      }),
    )
    .output(AppendValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesRangeClear: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        range: 'string',
      }),
    )
    .output(ClearValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClear: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'ranges?': type('string[]').describe(
          'The ranges to clear, in [A1 notation or R1C1 notation](/sheets/api/guides/concepts#cell).',
        ),
      }),
    )
    .output(BatchClearValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilter: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'dataFilters?': type(DataFilterSchema)
          .array()
          .describe('The DataFilters used to determine which ranges to clear.'),
      }),
    )
    .output(BatchClearValuesByDataFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SpreadsheetsSpreadsheetIdValuesBatchGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'dateTimeRenderOption?': "'SERIAL_NUMBER' | 'FORMATTED_STRING'",
        'majorDimension?': "'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'",
        'ranges?': 'string[]',
        'valueRenderOption?': "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
      }),
    )
    .output(BatchGetValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilter: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'dataFilters?': type(DataFilterSchema)
          .array()
          .describe(
            'The data filters used to match the ranges of values to retrieve. Ranges that match any of the specified data filters are included in the response.',
          ),
        'dateTimeRenderOption?': type("'SERIAL_NUMBER' | 'FORMATTED_STRING'").describe(
          'How dates, times, and durations should be represented in the output. This is ignored if value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        ),
        'majorDimension?': type("'DIMENSION_UNSPECIFIED' | 'ROWS' | 'COLUMNS'").describe(
          'The major dimension that results should use. For example, if the spreadsheet data is: `A1=1,B1=2,A2=3,B2=4`, then a request that selects that range and sets `majorDimension=ROWS` returns `[[1,2],[3,4]]`, whereas a request that sets `majorDimension=COLUMNS` returns `[[1,3],[2,4]]`.',
        ),
        'valueRenderOption?': type("'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'").describe(
          'How values should be represented in the output. The default render option is FORMATTED_VALUE.',
        ),
      }),
    )
    .output(BatchGetValuesByDataFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'data?': type(ValueRangeSchema)
          .array()
          .describe('The new values to apply to the spreadsheet.'),
        'includeValuesInResponse?': type('boolean').describe(
          'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
        ),
        'responseDateTimeRenderOption?': type("'SERIAL_NUMBER' | 'FORMATTED_STRING'").describe(
          'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        ),
        'responseValueRenderOption?': type(
          "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
        ).describe(
          'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
        ),
        'valueInputOption?': type(
          "'INPUT_VALUE_OPTION_UNSPECIFIED' | 'RAW' | 'USER_ENTERED'",
        ).describe('How the input data should be interpreted.'),
      }),
    )
    .output(BatchUpdateValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilter: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'data?': type(DataFilterValueRangeSchema)
          .array()
          .describe(
            'The new values to apply to the spreadsheet. If more than one range is matched by the specified DataFilter the specified values are applied to all of those ranges.',
          ),
        'includeValuesInResponse?': type('boolean').describe(
          'Determines if the update response should include the values of the cells that were updated. By default, responses do not include the updated values. The `updatedData` field within each of the BatchUpdateValuesResponse.responses contains the updated values. If the range to write was larger than the range actually written, the response includes all values in the requested range (excluding trailing empty rows and columns).',
        ),
        'responseDateTimeRenderOption?': type("'SERIAL_NUMBER' | 'FORMATTED_STRING'").describe(
          'Determines how dates, times, and durations in the response should be rendered. This is ignored if response_value_render_option is FORMATTED_VALUE. The default dateTime render option is SERIAL_NUMBER.',
        ),
        'responseValueRenderOption?': type(
          "'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA'",
        ).describe(
          'Determines how values in the response should be rendered. The default render option is FORMATTED_VALUE.',
        ),
        'valueInputOption?': type(
          "'INPUT_VALUE_OPTION_UNSPECIFIED' | 'RAW' | 'USER_ENTERED'",
        ).describe('How the input data should be interpreted.'),
      }),
    )
    .output(BatchUpdateValuesByDataFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdBatchUpdate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'includeSpreadsheetInResponse?': type('boolean').describe(
          'Determines if the update response should include the spreadsheet resource.',
        ),
        'requests?': type(RequestSchema)
          .array()
          .describe(
            'A list of updates to apply to the spreadsheet. Requests will be applied in the order they are specified. If any request is not valid, no requests will be applied.',
          ),
        'responseIncludeGridData?': type('boolean').describe(
          "True if grid data should be returned. Meaningful only if include_spreadsheet_in_response is 'true'. This parameter is ignored if a field mask was set in the request.",
        ),
        'responseRanges?': type('string[]').describe(
          "Limits the ranges included in the response spreadsheet. Meaningful only if include_spreadsheet_in_response is 'true'.",
        ),
      }),
    )
    .output(BatchUpdateSpreadsheetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SpreadsheetsSpreadsheetIdGetByDataFilter: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        spreadsheetId: 'string',
        'dataFilters?': type(DataFilterSchema)
          .array()
          .describe(
            'The DataFilters used to select which ranges to retrieve from the spreadsheet.',
          ),
        'includeGridData?': type('boolean').describe(
          'True if grid data should be returned. This parameter is ignored if a field mask was set in the request.',
        ),
      }),
    )
    .output(SpreadsheetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
