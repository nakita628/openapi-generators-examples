import { Elysia } from 'elysia'
import {
  AdditionalLevelsSchema,
  AreaOfLawSchema,
  AreaOfLawResponseSchema,
  AttorneyRepresentationTypeSchema,
  AttorneyRepresentationTypeResponseSchema,
  AttorneyTypeSchema,
  AttorneyTypeResponseSchema,
  CaseClassSchema,
  CaseClassResponseSchema,
  CaseRelationshipTypeSchema,
  CaseRelationshipTypeResponseSchema,
  CaseStatusSchema,
  CaseStatusGroupSchema,
  CaseStatusGroupResponseSchema,
  CaseStatusResponseSchema,
  CaseTypeSchema,
  CaseTypeGroupSchema,
  CaseTypeGroupResponseSchema,
  CaseTypeResponseSchema,
  CauseOfActionSchema,
  CauseOfActionAdditionalDataSchema,
  CauseOfActionAdditionalDataResponseSchema,
  CauseOfActionGroupSchema,
  CauseOfActionGroupResponseSchema,
  CauseOfActionResponseSchema,
  ChargeSchema,
  ChargeAdditionalDataSchema,
  ChargeAdditionalDataResponseSchema,
  ChargeDegreeSchema,
  ChargeDegreeResponseSchema,
  ChargeGroupSchema,
  ChargeGroupResponseSchema,
  ChargeResponseSchema,
  ChargeSeveritySchema,
  ChargeSeverityResponseSchema,
  CourtSchema,
  CourtLocationSchema,
  CourtLocationResponseSchema,
  CourtResponseSchema,
  CourtServiceStatusSchema,
  CourtServiceStatusResponseSchema,
  CourtSystemSchema,
  CourtSystemResponseSchema,
  CourtTypeSchema,
  CourtTypeResponseSchema,
  ExceptionSchema,
  JudgeTypeSchema,
  JudgeTypeResponseSchema,
  JurisdictionGeoSchema,
  JurisdictionGeoResponseSchema,
  PartyRoleSchema,
  PartyRoleGroupSchema,
  PartyRoleGroupResponseSchema,
  PartyRoleResponseSchema,
  ServiceStatusSchema,
  ServiceStatusDownDetailsSchema,
} from '../../components/schemas'
import { MasterdataModel } from './model'

export const masterdata = new Elysia()
  .model({
    AdditionalLevels: AdditionalLevelsSchema,
    AreaOfLaw: AreaOfLawSchema,
    AreaOfLawResponse: AreaOfLawResponseSchema,
    AttorneyRepresentationType: AttorneyRepresentationTypeSchema,
    AttorneyRepresentationTypeResponse: AttorneyRepresentationTypeResponseSchema,
    AttorneyType: AttorneyTypeSchema,
    AttorneyTypeResponse: AttorneyTypeResponseSchema,
    CaseClass: CaseClassSchema,
    CaseClassResponse: CaseClassResponseSchema,
    CaseRelationshipType: CaseRelationshipTypeSchema,
    CaseRelationshipTypeResponse: CaseRelationshipTypeResponseSchema,
    CaseStatus: CaseStatusSchema,
    CaseStatusGroup: CaseStatusGroupSchema,
    CaseStatusGroupResponse: CaseStatusGroupResponseSchema,
    CaseStatusResponse: CaseStatusResponseSchema,
    CaseType: CaseTypeSchema,
    CaseTypeGroup: CaseTypeGroupSchema,
    CaseTypeGroupResponse: CaseTypeGroupResponseSchema,
    CaseTypeResponse: CaseTypeResponseSchema,
    CauseOfAction: CauseOfActionSchema,
    CauseOfActionAdditionalData: CauseOfActionAdditionalDataSchema,
    CauseOfActionAdditionalDataResponse: CauseOfActionAdditionalDataResponseSchema,
    CauseOfActionGroup: CauseOfActionGroupSchema,
    CauseOfActionGroupResponse: CauseOfActionGroupResponseSchema,
    CauseOfActionResponse: CauseOfActionResponseSchema,
    Charge: ChargeSchema,
    ChargeAdditionalData: ChargeAdditionalDataSchema,
    ChargeAdditionalDataResponse: ChargeAdditionalDataResponseSchema,
    ChargeDegree: ChargeDegreeSchema,
    ChargeDegreeResponse: ChargeDegreeResponseSchema,
    ChargeGroup: ChargeGroupSchema,
    ChargeGroupResponse: ChargeGroupResponseSchema,
    ChargeResponse: ChargeResponseSchema,
    ChargeSeverity: ChargeSeveritySchema,
    ChargeSeverityResponse: ChargeSeverityResponseSchema,
    Court: CourtSchema,
    CourtLocation: CourtLocationSchema,
    CourtLocationResponse: CourtLocationResponseSchema,
    CourtResponse: CourtResponseSchema,
    CourtServiceStatus: CourtServiceStatusSchema,
    CourtServiceStatusResponse: CourtServiceStatusResponseSchema,
    CourtSystem: CourtSystemSchema,
    CourtSystemResponse: CourtSystemResponseSchema,
    CourtType: CourtTypeSchema,
    CourtTypeResponse: CourtTypeResponseSchema,
    Exception: ExceptionSchema,
    JudgeType: JudgeTypeSchema,
    JudgeTypeResponse: JudgeTypeResponseSchema,
    JurisdictionGeo: JurisdictionGeoSchema,
    JurisdictionGeoResponse: JurisdictionGeoResponseSchema,
    PartyRole: PartyRoleSchema,
    PartyRoleGroup: PartyRoleGroupSchema,
    PartyRoleGroupResponse: PartyRoleGroupResponseSchema,
    PartyRoleResponse: PartyRoleResponseSchema,
    ServiceStatus: ServiceStatusSchema,
    ServiceStatusDownDetails: ServiceStatusDownDetailsSchema,
  })
  .get('/masterData/areaOfLaw', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getAreasOfLawQuery,
    response: { 200: 'AreaOfLawResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'AreaOfLaw Object.',
      description:
        'Returns AreaOfLaw Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> AreaOfLawQueryObject\n',
      operationId: 'getAreasOfLaw',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/areaOfLaw/:areaOfLawId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getAreaOfLawParams,
    response: { 200: 'AreaOfLaw', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'AreaOfLaw Object for the given AreaOfLaw Id.',
      description: 'AreaOfLaw Object for the given AreaOfLaw Id.\n',
      operationId: 'getAreaOfLaw',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/attorneyRepresentationType', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getAttorneyRepresentationTypesQuery,
    response: { 200: 'AttorneyRepresentationTypeResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Attorney Representation Type Object.',
      description:
        'Returns Attorney Representation Type Objects.\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> AttorneyRepresentationTypeQueryObject\n',
      operationId: 'getAttorneyRepresentationTypes',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/attorneyRepresentationType/:attorneyRepresentationTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getAttorneyRepresentationTypeParams,
    response: { 200: 'AttorneyRepresentationType', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Attorney Representation Type Object for the given attorneyRepresentationTypeId.',
      description:
        'Returns Attorney Representation Type Object for the given attorneyRepresentationTypeId.\n',
      operationId: 'getAttorneyRepresentationType',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/attorneyType', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getAttorneyTypesQuery,
    response: { 200: 'AttorneyTypeResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Attorney Type Object.',
      description:
        'Returns Attorney Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> AttorneyTypeQueryObject\n',
      operationId: 'getAttorneyTypes',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/attorneyType/:attorneyTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getAttorneyTypeParams,
    response: { 200: 'AttorneyType', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Attorney Type Object for given Attorney Type Id.',
      description: 'Attorney Type Object for given Attorney Type Id.\n',
      operationId: 'getAttorneyType',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCasesClassQuery,
    response: { 200: 'CaseClassResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Case Class Object.',
      description:
        'Returns Case Class information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseClassQueryObject\n',
      operationId: 'getCasesClass',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseClass/:caseClassId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCaseClassParams,
    response: { 200: 'CaseClass', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Case Class Object for the given Case Class Id.',
      description: 'Case Class for the given Case Class Id.\n',
      operationId: 'getCaseClass',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseRelationshipType', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCaseRelationshipTypesQuery,
    response: { 200: 'CaseRelationshipTypeResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Case Relationship Type Object.',
      description:
        'Returns Case Relationship Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseRelationshipTypeQueryObject\n',
      operationId: 'getCaseRelationshipTypes',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseRelationshipType/:caseRelationshipTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCaseRelationshipTypeParams,
    response: { 200: 'CaseRelationshipType', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Case Relationship Type Object for the given caseRelationshipTypeId.',
      description: 'Case Relationship Type Object for the given caseRelationshipTypeId.\n',
      operationId: 'getCaseRelationshipType',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCasesStatusQuery,
    response: { 200: 'CaseStatusResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Case Status Object.',
      description:
        'Returns Case Status Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> CaseStatusQueryObject\n',
      operationId: 'getCasesStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseStatus/:caseStatusId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCaseStatusParams,
    response: { 200: 'CaseStatus', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Returns the caseStatus information for the given caseStatusId.',
      description: 'Case Status Object for given Case Status Id.\n',
      operationId: 'getCaseStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseStatusGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCaseStatusGroupsQuery,
    response: { 200: 'CaseStatusGroupResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Case Status Group Object.',
      description:
        'Returns Case Status Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseStatusGroupQueryObject\n',
      operationId: 'getCaseStatusGroups',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseStatusGroup/:caseStatusGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCaseStatusGroupParams,
    response: { 200: 'CaseStatusGroup', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Returns the caseStatusGroup information for the given caseStatusGroupId.',
      description: 'CaseStatusGroup information for the given Id.\n',
      operationId: 'getCaseStatusGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseType', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCaseTypesQuery,
    response: { 200: 'CaseTypeResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Case Type Object.',
      description:
        'Returns Case Type information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseTypeQueryObject\n',
      operationId: 'getCaseTypes',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseType/:caseTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCaseTypeParams,
    response: { 200: 'CaseType', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'CaseType Object for given Case Type Id.',
      description: 'CaseType Object for the given Case Type Id.\n',
      operationId: 'getCaseType',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseTypeGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCaseTypeGroupsQuery,
    response: { 200: 'CaseTypeGroupResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'CaseTypeGroup Object.',
      description:
        'Returns CaseTypeGroup Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseTypeGroupQueryObject\n',
      operationId: 'getCaseTypeGroups',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/caseTypeGroup/:caseTypeGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCaseTypeGroupParams,
    response: { 200: 'CaseTypeGroup', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'CaseType Group for the given CaseType Group Id.',
      description: 'Returns CaseType Group for the given CaseType Group Id.\n',
      operationId: 'getCaseTypeGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/causeOfAction', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCausesOfActionQuery,
    response: { 200: 'CauseOfActionResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'CauseOfAction Object.',
      description:
        'Returns CauseOfAction Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionQueryObject\n',
      operationId: 'getCausesOfAction',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/causeOfAction/:causeOfActionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCauseOfActionParams,
    response: { 200: 'CauseOfAction', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'CauseOfAction Object for the given causeOfActionId.',
      description: 'CauseOfAction Object for the given causeOfActionId.\n',
      operationId: 'getCauseOfAction',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/causeOfActionAdditionalData', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCausesOfActionAdditionalDataQuery,
    response: { 200: 'CauseOfActionAdditionalDataResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'CauseOfActionAdditionaData Object.',
      description:
        'Returns CauseOfActionAdditionaData Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionAdditionalDataQueryObject\n',
      operationId: 'getCausesOfActionAdditionalData',
      security: [{ bearerAuth: [] }],
    },
  })
  .get(
    '/masterData/causeOfActionAdditionalData/:causeOfActionAdditionalDataId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MasterdataModel.getCauseOfActionAdditionalDataParams,
      response: { 200: 'CauseOfActionAdditionalData', 404: 'Exception', 500: 'Exception' },
      detail: {
        tags: ['Court Standards API'],
        summary: 'CauseOfActionAdditionalData Object for the given causeOfActionAdditionalDataId.',
        description:
          'CauseOfActionAdditionalData Object for the given causeOfActionAdditionalDataId.\n',
        operationId: 'getCauseOfActionAdditionalData',
        security: [{ bearerAuth: [] }],
      },
    },
  )
  .get('/masterData/causeOfActionGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCausesOfActionGroupQuery,
    response: { 200: 'CauseOfActionGroupResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'CauseOfActionGroup Object.',
      description:
        'Returns CauseOfActionGroup Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionGroupQueryObject\n',
      operationId: 'getCausesOfActionGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/causeOfActionGroup/:causeOfActionGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCauseOfActionGroupParams,
    response: { 200: 'CauseOfActionGroup', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'CauseOfActionGroup Object for the given causeOfActionGroupId.',
      description: 'CauseOfActionGroup Object for the given causeOfActionGroupId.\n',
      operationId: 'getCauseOfActionGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/charge', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getChargesQuery,
    response: { 200: 'ChargeResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Charge Object.',
      description:
        'Returns Charge Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeQueryObject\n',
      operationId: 'getCharges',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/charge/:chargeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getChargeParams,
    response: { 200: 'Charge', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Charge Object for the given chargeId.',
      description: 'Charge Object for the given chargeId.\n',
      operationId: 'getCharge',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/chargeAdditionalData', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getChargesAdditionalDataQuery,
    response: { 200: 'ChargeAdditionalDataResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Charge Additional Data Object.',
      description:
        'Returns ChargeAdditionalData Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeAdditionalDataQueryObject\n',
      operationId: 'getChargesAdditionalData',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/chargeAdditionalData/:chargeAdditionalDataId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getChargeAdditionalDataParams,
    response: { 200: 'ChargeAdditionalData', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Charge Additional Data Object for the given chargeAdditionalDataId.',
      description: 'Charge Additional Data Object for the given chargeAdditionalDataId.\n',
      operationId: 'getChargeAdditionalData',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/chargeDegree', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getChargesDegreeQuery,
    response: { 200: 'ChargeDegreeResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'ChargeDegree Object.',
      description:
        'Returns ChargeDegree Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeDegreeQueryObject\n',
      operationId: 'getChargesDegree',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/chargeDegree/:chargeDegreeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getChargeDegreeParams,
    response: { 200: 'ChargeDegree', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'ChargeDegree Object for the given chargeDegreeId.',
      description: 'ChargeDegree Object for the given chargeDegreeId.\n',
      operationId: 'getChargeDegree',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/chargeGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getChargeGroupsQuery,
    response: { 200: 'ChargeGroupResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Charge Group Object.',
      description:
        'Returns Charge Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeGroupQueryObject\n',
      operationId: 'getChargeGroups',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/chargeGroup/:chargeGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getChargeGroupParams,
    response: { 200: 'ChargeGroup', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Charge Group Object for the given chargeGroupId.',
      description: 'Charge Group Object for the given chargeGroupId.\n',
      operationId: 'getChargeGroup',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/chargeSeverity', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getChargesSeverityQuery,
    response: { 200: 'ChargeSeverityResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'ChargeSeverity Object.',
      description:
        'Returns ChargeSeverity Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeSeverityQueryObject\n',
      operationId: 'getChargesSeverity',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/chargeSeverity/:chargeSeverityId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getChargeSeverityParams,
    response: { 200: 'ChargeSeverity', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'ChargeSeverity Object for the given chargeSeverityId.',
      description: 'ChargeSeverity Object for the given chargeSeverityId.\n',
      operationId: 'getChargeSeverity',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/court', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCourtsQuery,
    response: { 200: 'CourtResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Court Objects.',
      description:
        'Returns the court information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtQueryObject\n',
      operationId: 'getCourts',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/court/:courtId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCourtParams,
    response: { 200: 'Court', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Court Object for given courtId.',
      description: 'Returns court information for given courtId.\n',
      operationId: 'getCourt',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/court/:courtId/appealCourts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getAppealCourtsForCourtParams,
    query: MasterdataModel.getAppealCourtsForCourtQuery,
    response: { 200: 'CourtResponse', 400: 'Exception', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Appeal Court Objects for given courtId.',
      description: 'Returns Appeal Court Objects for given courtId.\n',
      operationId: 'getAppealCourtsForCourt',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/court/:courtId/courtLocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCourtLocationsForCourtParams,
    query: MasterdataModel.getCourtLocationsForCourtQuery,
    response: {
      200: 'CourtLocationResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Associated Court Location for given courtId.',
      description: 'Contains the Court Location Object for given courtId.\n',
      operationId: 'getCourtLocationsForCourt',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/court/:courtId/jurisdictionGeo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getJurisdictionGeoForCourtParams,
    query: MasterdataModel.getJurisdictionGeoForCourtQuery,
    response: {
      200: 'JurisdictionGeoResponse',
      400: 'Exception',
      404: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Jurisdiction Geo Objects for given courtId.',
      description: 'Returns Jurisdiction Geo Objects for given courtId.\n',
      operationId: 'getJurisdictionGeoForCourt',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtLocation', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCourtLocationsQuery,
    response: { 200: 'CourtLocationResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Courthouse Object.',
      description:
        'Returns the Courthouse Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtLocationQueryObject\n',
      operationId: 'getCourtLocations',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtLocation/:courtLocationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCourtLocationParams,
    response: { 200: 'CourtLocation', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Courthouse Object for given Court Location Id.',
      description: 'Contains the Court Location Object.\n',
      operationId: 'getCourtLocation',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtLocation/:courtLocationId/courts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCourtsForCourtLocationParams,
    query: MasterdataModel.getCourtsForCourtLocationQuery,
    response: { 200: 'CourtResponse', 400: 'Exception', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Associated Court for given Court Location.',
      description: 'Returns Associated Court for given Court Location.\n',
      operationId: 'getCourtsForCourtLocation',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtServiceStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCourtsServiceStatusQuery,
    response: { 200: 'CourtServiceStatusResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Court Service Status Object.',
      description:
        'Returns Court Service Status Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtServiceStatusQueryObject\n',
      operationId: 'getCourtsServiceStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtServiceStatus/:courtServiceStatusId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCourtServiceStatusParams,
    response: { 200: 'CourtServiceStatus', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Court Service Status Object for the given courtServiceStatusId.',
      description: 'Court Service Status Object for the given courtServiceStatusId.\n',
      operationId: 'getCourtServiceStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtSystem', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCourtSystemsQuery,
    response: { 200: 'CourtSystemResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Court System Objects.',
      description:
        'Returns the Court System Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtSystemQueryObject\n',
      operationId: 'getCourtSystems',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtSystem/:courtSystemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCourtSystemParams,
    response: { 200: 'CourtSystem', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Court System Object for given courtSystemId.',
      description: 'Contains the Court System object.\n',
      operationId: 'getCourtSystem',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtType', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getCourtTypesQuery,
    response: { 200: 'CourtTypeResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Court Type Objects.',
      description:
        'Returns the Court Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtTypeQueryObject\n',
      operationId: 'getCourtTypes',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/courtType/:courtTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCourtTypeParams,
    response: { 200: 'CourtType', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Court Type Object for given courtTypeId.',
      description: 'Contains the Court Type Object.\n',
      operationId: 'getCourtType',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/judgeType', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getJudgeTypesQuery,
    response: { 200: 'JudgeTypeResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Judge Type Object.',
      description:
        'Returns Judge Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> JudgeTypeQueryObject\n',
      operationId: 'getJudgeTypes',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/judgeType/:judgeTypeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getJudgeTypeParams,
    response: { 200: 'JudgeType', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Judge Type Object for the given judgeTypeId.',
      description: 'Judge Type Object for the given judgeTypeId.\n',
      operationId: 'getJudgeType',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/jurisdictionGeo', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getJurisdictionsGeoQuery,
    response: { 200: 'JurisdictionGeoResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Jurisdiction Geo Object.',
      description:
        'Returns the Jurisdiction Geo Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> JurisdictionGeoQueryObject\n',
      operationId: 'getJurisdictionsGeo',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/jurisdictionGeo/:jurisdictionGeoId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getJurisdictionGeoParams,
    response: { 200: 'JurisdictionGeo', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Jurisdiction Geo Object for given Jurisdiction Geo Id.',
      description: 'Returns the Jurisdiction Geo Object for given Jurisdiction Geo Id.\n',
      operationId: 'getJurisdictionGeo',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/jurisdictionGeo/:jurisdictionGeoId/courts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getCourtsForJurisdictionGeoParams,
    query: MasterdataModel.getCourtsForJurisdictionGeoQuery,
    response: { 200: 'CourtResponse', 400: 'Exception', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Associated Court for given Jurisdiction Geo.',
      description: 'Returns Associated Court for given Jurisdiction Geo.\n',
      operationId: 'getCourtsForJurisdictionGeo',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/partyRole', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getPartyRolesQuery,
    response: { 200: 'PartyRoleResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Party Role Object.',
      description:
        'Returns Party Role Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> PartyRoleQueryObject\n',
      operationId: 'getPartyRoles',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/partyRole/:partyRoleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getPartyRoleParams,
    response: { 200: 'PartyRole', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Party Role Object.',
      description: 'Returns Party Role Object for given Party Role Id.\n',
      operationId: 'getPartyRole',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/partyRoleGroup', ({ query }) => { throw new Error('Not implemented') }, {
    query: MasterdataModel.getPartyRoleGroupsQuery,
    response: { 200: 'PartyRoleGroupResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Party Role Group Object.',
      description:
        'Returns Party Role Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> PartyRoleGroupQueryObject\n',
      operationId: 'getPartyRoleGroups',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/masterData/partyRoleGroup/:partyRoleGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MasterdataModel.getPartyRoleGroupParams,
    response: { 200: 'PartyRoleGroup', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Standards API'],
      summary: 'Party Role Group Object.',
      description: 'Returns Party Role Group Object for given Party Role Group Id.\n',
      operationId: 'getPartyRoleGroup',
      security: [{ bearerAuth: [] }],
    },
  })
