import { Elysia, t } from 'elysia'
import {
  BehaviorSchema,
  BehaviourOutputSchema,
  ChangeSchema,
  CheckSchema,
  CheckDetailsSchema,
  CheckDetailsOutputSchema,
  CheckOutputSchema,
  ChecksOutputSchema,
  CompanySummarySchema,
  ContinuousCheckSchema,
  ContinuousCheckEntrySchema,
  DatabaseSchema,
  ErrorSchema,
  GetContiuousCheckHistoryOutputSchema,
  HookSchema,
  HookOutputSchema,
  ListContinuousChecksOutputSchema,
  NameFoundSchema,
  ReportSchema,
  ReportOutputSchema,
  ReportsOutputSchema,
  ScoreSchema,
  ScoreConfigSchema,
  ScoreConfigOutputSchema,
  ScoreConfigsOutputSchema,
  ScoreDetailSchema,
  StatusSchema,
  SummarySchema,
  TableSchema,
  TableCellSchema,
  TableRowSchema,
  VehicleSummarySchema,
  WrongInputSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Behavior: BehaviorSchema,
    BehaviourOutput: BehaviourOutputSchema,
    Change: ChangeSchema,
    Check: CheckSchema,
    CheckDetails: CheckDetailsSchema,
    CheckDetailsOutput: CheckDetailsOutputSchema,
    CheckOutput: CheckOutputSchema,
    ChecksOutput: ChecksOutputSchema,
    CompanySummary: CompanySummarySchema,
    ContinuousCheck: ContinuousCheckSchema,
    ContinuousCheckEntry: ContinuousCheckEntrySchema,
    Database: DatabaseSchema,
    Error: ErrorSchema,
    GetContiuousCheckHistoryOutput: GetContiuousCheckHistoryOutputSchema,
    Hook: HookSchema,
    HookOutput: HookOutputSchema,
    ListContinuousChecksOutput: ListContinuousChecksOutputSchema,
    NameFound: NameFoundSchema,
    Report: ReportSchema,
    ReportOutput: ReportOutputSchema,
    ReportsOutput: ReportsOutputSchema,
    Score: ScoreSchema,
    ScoreConfig: ScoreConfigSchema,
    ScoreConfigOutput: ScoreConfigOutputSchema,
    ScoreConfigsOutput: ScoreConfigsOutputSchema,
    ScoreDetail: ScoreDetailSchema,
    Status: StatusSchema,
    Summary: SummarySchema,
    Table: TableSchema,
    TableCell: TableCellSchema,
    TableRow: TableRowSchema,
    VehicleSummary: VehicleSummarySchema,
    WrongInput: WrongInputSchema,
  })
  .post('/v1/behavior', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.reportBehaviorBody,
    response: { 201: 'BehaviourOutput', 400: V1Model.reportBehaviorResponse400 },
    detail: {
      tags: ['behavior'],
      summary: 'Report Behavior',
      description:
        'Creates a behavior item to report employee conducts that do not or might not be included in their background check. This report includes both possitive and negative behaviors and sorts them by severity.\n\n### Reasons to report a person\n\n<table>\n  <tr>\n    <td style="width: 100px"><center><b>Very High</b><br>(Score: 1)</td>\n    <td>Rape, Drug Dealing, Sexual Harassment</td>\n  </tr>\n  <tr>\n    <td><center><b>High</b><br>(Score: 0.8)</td>\n    <td>Theft, Fights, Aggressive Behaviour, Identity Fraud, Drunk, Drug Possession</td>\n  </tr>\n  <tr>\n    <td><center><b>Medium</b><br>(Score: 0.6)</td>\n    <td>Absences</td>\n  </tr>\n  <tr>\n    <td><center><b>Low</b><br>(Score: 0.4)</td>\n    <td>Tardiness, Confidentiality Breach</td>\n  </tr>\n  <tr>\n    <td><center><b>None</b><br>(Score: 0)</td>\n    <td>Good Reputation</td>\n  </tr>\n  <tr>\n    <td><center><b>Unknown</b></td>\n    <td>No information</td>\n  </tr>\n</table>\n\n**NOTE:** If the reason of your report is not here, please contact Truora support team.\n',
      operationId: 'reportBehavior',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/checks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listChecksQuery,
    response: { 200: 'ChecksOutput' },
    detail: {
      tags: ['checks'],
      summary: 'List Checks',
      description: 'Lists the existing checks in the account or in a specified report.',
      operationId: 'listChecks',
      security: [{ 'api-key': [] }],
    },
  })
  .post('/v1/checks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createCheckHeaders,
    body: V1Model.createCheckBody,
    response: { 201: 'CheckOutput', 400: 'Error', 429: 'Error' },
    detail: {
      tags: ['checks'],
      summary: 'Create a background check',
      description:
        'Creates a background check and queues it to start collecting information. The full details of background checks can be retrieved with their respective Check IDs using getCheck endpoint. Keep in mind that, depending on the check type, input document, and country of a search, certain inputs are required. You should always provide as many inputs as possible in order to get the highest accuracy.\n\nIf your check type is not referenced in the following table, please reach out to find out the fields that apply for you.\n\n| Country | Person-National | PersonForeigner | Company | Vehicle-National | Vehicle-Foreigner |\n|:-------:|:---------------:|:---------------:|:-------:|:----------------:|:-----------------:|\n| Chile<br>CL | national_id*<br>date_of_birth<br>phone_number | foreign_id*<br>date_of_birth*<br>phone_number<br>first_name*<br>last_name*<br>native_country* | N/A | national_id*<br>license_plate*<br>payment_date (Santiago only)<br>driver_license (Santiago only) | foreign_id*<br>first_name*<br>last_name*<br>date_of_birth*<br>native_country*<br>license_plate*<br>payment_date (Santiago only)<br>driver_license (Santiago only) |\n| Colombia<br>CO | national_id*<br>date_of_birth<br>issue_date<br>phone_number | foreign_id* or PEP*<br>date_of_birth<br>phone_number<br>issue_date* | tax_id*<br>national_id | national_id*<br>date_of_birth<br>phone_number<br>license_plate*<br>owner_document_type<br>owner_document_id | foreign_id*<br>date_of_birth<br>phone_number<br>license_plate*<br>issue_date* |\n| Mexico<br>MX | national_id*<br>phone_number | foreign_id* | tax_id* | license_plate*<br>national_id<br>vehicle_id<br>driver_license(Estado de Mexico only) | N/A |\n| Brazil<br>BR | national_id*<br>date_of_birth*<br>region*<br>phone_number | N/A | tax_id* | license_plate* | N/A |\n| Costa Rica<br>CR | national_id*<br>phone_number | foreign_id* | N/A | license_plate* | N/A |\n| Ecuador<br>EC | national_id*<br>phone_number | foreign_id* | tax_id* | license_plate* | N/A |\n| Peru<br>PE | national_id*<br>date_of_birth<br>phone_number | foreign_id*<br>ptp<br>date_of_birth*<br>phone_number | N/A | national_id*<br>date_of_birth<br>license_plate* | foreign_id*<br>ptp<br>date_of_birth*<br>license_plate* |\n| Argentina<br>AR | national_id* | N/A | N/A | national_id* | N/A |\n| International<br>ALL | name* | name* | company_name* | N/A | N/A |\n\n(*) Required field',
      operationId: 'createCheck',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/checks/health', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.GetHealthDashboardQuery,
    response: { 200: V1Model.GetHealthDashboardResponse200 },
    detail: {
      tags: ['checks'],
      summary: 'Get Health Dashboard',
      description: 'Get the status of a database',
      operationId: 'GetHealthDashboard',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/checks/:check_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCheckParams,
    response: { 200: 'CheckOutput', 404: 'Error' },
    detail: {
      tags: ['checks'],
      summary: 'Get Background Check',
      description:
        'Returns the results of the check that matches the ID provided, complete with a set of scores explained below.\n\n### Scores:\n\n\n- **Global Score**: Average risk associated with a person, company or vehicle, according to  the background check results. The global score considers results that are validated with the  ID number provided. The score ranges from 0 to 1, where 0 represents high risk and 1 low risk.\n\n\n- **ID Score**: Average risk associated with a person according to the background check  results. The ID score considers the results that are validated with a person identity  document. The score ranges from 0 to 1, where 0 represents high risk and 1 low risk. \n\n\n- **Homonym Score**: Average risk associated with a person according to the background check  results. The homonym score considers results that are validated against the name of a person and could not be validated with their ID number. These results might have homonyms associated with them. The score ranges from 0 to 1, where 0 represents high risk and 1 low risk.\n\n\nIn order to calculate these scores, a weighted average is considered with different weights allocated to each dataset. Scores can be customized using the config endpoints by assigning a weight to each dataset according to its relevance.\n\nKeep in mind that results from the API vary depending on the country, check type and the inputs entered on check creation.',
      operationId: 'getCheck',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/checks/:check_id/details', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listCheckDetailsParams,
    query: V1Model.listCheckDetailsQuery,
    response: { 200: 'CheckDetailsOutput' },
    detail: {
      tags: ['checks'],
      summary: 'List Check Details',
      description: 'Lists all details associated with a Check. It can be paginated.',
      operationId: 'listCheckDetails',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/checks/:check_id/pdf', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPDFParams,
    query: V1Model.getPDFQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['pdf'],
      summary: 'Get PDF',
      description: 'Downloads the PDF in the specified language, Spanish by default.',
      operationId: 'getPDF',
    },
  })
  .post('/v1/checks/:check_id/pdf', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.CreatePDFParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['pdf'],
      summary: 'Create PDF',
      description: 'Creates a PDF containing the background check results.',
      operationId: 'CreatePDF',
    },
  })
  .get('/v1/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listScoreConfigsQuery,
    response: { 200: 'ScoreConfigsOutput' },
    detail: {
      tags: ['custom-type'],
      summary: 'List Score Configurations',
      description: 'Lists the custom score configurations of the associated account.',
      operationId: 'listScoreConfigs',
    },
  })
  .put('/v1/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.UpdateCustomTypeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['custom-type'],
      summary: 'Update Custom Type',
      description:
        'Allows updating a custom type. Person, vehicle, and company types are not modifiable',
      operationId: 'UpdateCustomType',
      security: [{ 'api-key': [] }],
    },
  })
  .post('/v1/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createScoreConfigBody,
    response: { 201: 'ScoreConfigOutput', 400: 'Error' },
    detail: {
      tags: ['custom-type'],
      summary: 'Create Score Configurations',
      description:
        'Create a custom score configuration selecting the weight for each background check dataset and the country where it applies. Weights are numbers between 0 and 1 that represent how impactful the dataset is for the score. Keep in mind that the sum of all weights must equal 1.',
      operationId: 'createScoreConfig',
    },
  })
  .delete('/v1/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.DeleteCustomTypeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['custom-type'],
      summary: 'Delete Custom Type',
      description:
        'Allows deleting a custom type. Person, vehicle, and company types cannot be deleted',
      operationId: 'DeleteCustomType',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/continuous-checks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListContinuousChecksOutput' },
    detail: {
      tags: ['continuous'],
      description: 'Lists all continuous checks',
      operationId: 'ListContinuousChecks',
    },
  })
  .post('/v1/continuous-checks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createContinuousCheckBody,
    response: { 201: 'ContinuousCheck', 400: 'Error' },
    detail: {
      tags: ['continuous'],
      description:
        'Creates a continuous check that will run background checks recurrently according to the frequency provided.',
      operationId: 'createContinuousCheck',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/continuous-checks/:continuous_check_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.GetContinuousCheckParams,
    response: { 200: 'ContinuousCheck' },
    detail: {
      tags: ['continuous'],
      description: 'Lists history associated with a Check. It can be paginated',
      operationId: 'GetContinuousCheck',
      security: [{ 'api-key': [] }],
    },
  })
  .put('/v1/continuous-checks/:continuous_check_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.UpdateContinuousCheckParams,
    body: V1Model.UpdateContinuousCheckBody,
    response: { 200: 'ContinuousCheck' },
    detail: {
      tags: ['continuous'],
      description: 'Updates a continuous check',
      operationId: 'UpdateContinuousCheck',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/continuous-checks/:continuous_check_id/history', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1ContinuousChecksByContinuous_check_idHistoryParams,
    response: { 200: 'GetContiuousCheckHistoryOutput' },
    detail: {
      tags: ['continuous'],
      description: 'Lists background check logs. It can be paginated\r\n',
      operationId: 'getV1ContinuousChecksByContinuous_check_idHistory',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/hooks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HookOutput' },
    detail: {
      tags: ['hooks'],
      summary: 'Lists all hooks',
      description: 'Lists all the configured hooks in your account.',
      operationId: 'listHook',
      security: [{ 'api-key': [] }],
    },
  })
  .post('/v1/hooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createHookBody,
    response: { 201: 'Hook', 400: t.Void() },
    detail: {
      tags: ['hooks'],
      summary: 'Creates a hook subscription',
      description:
        'Creates a hook subscription to notify events in Truora plataform. Subscriptions broadcast data as events occur and additional subscription instances are not required in order to refresh the information. Events are received in an array as a JWT and are decoded using the signing key returned by this endpoint. Their structure is as follows:\n\n```\n{\n    "events": [\n        {\n            "event_action": "created",\n            "event_type": "check",\n            "id": "HKEdd28c569cf5eb74e45f0f4c092096e62c1c95ba2",\n            "object": {\n                "check_id": "CHK9c39003424c521aec8566ce59e1ddc86",\n                "country": "CO",\n                "creation_date": "2020-04-01T23:00:30.581232281Z",\n                "homonym_score": 0,\n                "id_score": 0,\n                "national_id": "1151959906",\n                "previous_check": "CHK4ec814fecd147eaae41027081d7d5caf",\n                "score": -1,\n                "status": "not_started",\n                "type": "person",\n                "update_date": "2020-04-01T23:00:30.680937413Z"\n            },\n            "timestamp": "2020-04-01T23:00:30Z",\n            "version": "1.0"\n        }\n    ],\n    "iat": 1585782031,\n    "iss": "Truora"\n}\n```\n\nKeep in mind that the object attribute varies depending on the event_type.',
      operationId: 'createHook',
      security: [{ 'api-key': [] }],
    },
  })
  .put('/v1/hooks/:hook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateHookParams,
    body: V1Model.updateHookBody,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: ['hooks'],
      summary: 'Updates hook',
      description: 'Updates a hook configuration.',
      operationId: 'updateHook',
      security: [{ 'api-key': [] }],
    },
  })
  .delete('/v1/hooks/:hook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletHookParams,
    response: { 200: V1Model.deletHookResponse200 },
    detail: {
      tags: ['hooks'],
      summary: 'Deletes hook',
      description: 'Deletes hook configuration.',
      operationId: 'deletHook',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listReportsQuery,
    response: { 200: 'ReportsOutput' },
    detail: {
      tags: ['reports'],
      summary: 'List Reports',
      description: 'Lists all reports asociated with the client or user requesting.',
      operationId: 'listReports',
    },
  })
  .post('/v1/reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createReportBody,
    response: { 201: 'ReportOutput', 400: 'ReportOutput' },
    detail: {
      tags: ['reports'],
      summary: 'Create Report',
      description: 'Creates a Report to which it is possible to associate multiple Checks.',
      operationId: 'createReport',
      security: [{ 'api-key': [] }],
    },
  })
  .get('/v1/reports/:report_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getReportParams,
    response: { 200: 'ReportOutput', 404: t.Void() },
    detail: {
      tags: ['reports'],
      summary: 'Get Report',
      description: 'Returns a report with the given ID.',
      operationId: 'getReport',
      security: [{ 'api-key': [] }],
    },
  })
  .post('/v1/reports/:report_id/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchUploadParams,
    body: V1Model.batchUploadBody,
    response: { 200: 'ReportOutput', 400: 'Error' },
    detail: {
      tags: ['reports'],
      summary: 'Batch Upload',
      description:
        'Upload multiple checks and associate them to the report. The inputs for these checks must be sent in an xlsx file, please use the following templates:\n\n**Person:** [Chile](https://app.truora.com/files/person/person-input-cl.xlsx), [Colombia](https://app.truora.com/files/person/person-input-co.xlsx), [Mexico](https://app.truora.com/files/person/person-input-mx.xlsx), [Peru](https://app.truora.com/files/person/person-input-pe.xlsx), [Costa Rica](https://app.truora.com/files/person/person-input-cr.xlsx), [Brazil](https://app.truora.com/files/person/person-input-br.xlsx)\n\n**Vehicle:** [Chile](https://app.truora.com/files/vehicle/vehicle-input-cl.xlsx), [Colombia](https://app.truora.com/files/vehicle/vehicle-input-co.xlsx), [Mexico](https://app.truora.com/files/vehicle/vehicle-input-mx.xlsx), [Peru](https://app.truora.com/files/vehicle/vehicle-input-pe.xlsx)\n\n**Company** [Colombia](https://app.truora.com/files/company/company-input-co.xlsx), [Mexico](https://app.truora.com/files/company/company-input-mx.xlsx), [Brazil](https://app.truora.com/files/company/company-input-br.xlsx)\n\nKeep in mind that we currently do not support batch uploads for custom check types. Background checks created by batch upload are processed with low priority.',
      operationId: 'batchUpload',
      security: [{ 'api-key': [] }],
    },
  })
