import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CloseoutDocumentSchema = type('string').describe(
  'Represents a file hyperlink or external hyperlink to a project closeout final report artifact.',
)

export type CloseoutDocument = typeof CloseoutDocumentSchema.infer

export const CoInvestigatorSchema = type('string').describe(
  'The name of an investigator who is a scientist or engineer for an project.',
)

export type CoInvestigator = typeof CoInvestigatorSchema.infer

export const DestinationSchema = type('string').describe(
  'Represents a destination towards which the technology on this project helps advance the Agency goals.',
)

export type Destination = typeof DestinationSchema.infer

export const FileSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the file.'),
  'size?': type('string').describe('The size of the file in bytes.'),
  'url?': type('string').describe('The TechPort URL at which the file is accessible for download.'),
}).describe('Represents a file associated with a library item.')

export type File = typeof FileSchema.infer

export const LibraryItemSchema = type({
  'completionDate?': type('string').describe('Date the library item was completed.'),
  'description?': type('string').describe('Description of the library item.'),
  'externalUrl?': type('string').describe('External URL for the library item.'),
  'files?': type(FileSchema).array().describe('List of files associated with the library item.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the library item.'),
  'publishedBy?': type('string').describe('Publisher of the library item.'),
  'publishedDate?': type('string').describe('Date the library item was published.'),
  'title?': type('string').describe('Title of the library item'),
  'type?': type('string').describe('Identifies the type of library item, e.g. Image'),
}).describe('Represents a specific library item that is part of this project.')

export type LibraryItem = typeof LibraryItemSchema.infer

export const OrganizationSchema = type({
  'acronym?': type('string').describe('The acronym of the organization.'),
  'city?': type('string').describe('The city in which the organization is located.'),
  'name?': type('string').describe('The name of the organization.'),
  'state?': type('string').describe('The state in which the organization is located.'),
}).describe('A NASA center/facility associated with an project.')

export type Organization = typeof OrganizationSchema.infer

export const PrincipalInvestigatorSchema = type('string').describe(
  'The name of the Principal Investigator who is a lead scientist or engineer for an project.',
)

export type PrincipalInvestigator = typeof PrincipalInvestigatorSchema.infer

export const ProgramDirectorSchema = type('string').describe(
  'The name of a Program Director responsible for management of an project.',
)

export type ProgramDirector = typeof ProgramDirectorSchema.infer

export const ProgramManagerSchema = type('string').describe(
  'The name of a Program Manager responsible for management of an project.',
)

export type ProgramManager = typeof ProgramManagerSchema.infer

export const TechnologyAreaSchema = type({
  'code?': type('string').describe('The code identifier for the Technology Area.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the Technology Area.'),
  'name?': type('string').describe('The name of the Technology Area.'),
}).describe(
  'The Technology Area for a given technology that corresponds to the NASA Technology Roadmap.',
)

export type TechnologyArea = typeof TechnologyAreaSchema.infer

export const ProjectManagerSchema = type('string').describe(
  'The name of a Project Manager responsible for management of an project.',
)

export type ProjectManager = typeof ProjectManagerSchema.infer

export const WorkLocationSchema = type('string').describe(
  'A state/territory where work on this project is performed.',
)

export type WorkLocation = typeof WorkLocationSchema.infer

export const ProjectSchema = type({
  'acronym?': type('string').describe('Abbreviated name of the project.'),
  'additionalTas?': type(TechnologyAreaSchema)
    .array()
    .describe('List of additional and cross-cutting technology areas associated with the project.'),
  'benefits?': type('string').describe(
    'Describes the benefits offered to NASA funded and planned missions, unfunded or planned missions, commercial space industry, and to the nation.',
  ),
  'closeoutDocuments?': type(CloseoutDocumentSchema)
    .array()
    .describe(
      'List of document files or links to the project final report closeout documentation.',
    ),
  'closeoutSummary?': type('string').describe('The project closeout summary excerpt.'),
  'coFundingPartners?': type(OrganizationSchema)
    .array()
    .describe(
      'Other government agencies, NASA Mission Directoratres, universities, or commercial entities performing contributing resources to this project.',
    ),
  'coInvestigators?': type(CoInvestigatorSchema)
    .array()
    .describe(
      'Names of the additional investigators who are scientists or engineers for this project.',
    ),
  'description?': type('string').describe('A detailed description of the project.'),
  'destinations?': type(DestinationSchema)
    .array()
    .describe('List of the NASA destinations the technology on this project helps achieve.'),
  'endDate?': type('string').describe(
    'The month and year the project is expected to complete its work.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique identifier for the project.'),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'ISO 8601 full-date in the format YYYY-MM-DD describing the last time this project was updated.',
  ),
  'leadOrganization?': OrganizationSchema,
  'libraryItems?': type(LibraryItemSchema)
    .array()
    .describe('List of library items in the project library.'),
  'primaryTas?': type(TechnologyAreaSchema)
    .array()
    .describe(
      'List of primary technolgy areas (from the NASA Technology Roadmap) associated with the project.',
    ),
  'principalInvestigators?': type(PrincipalInvestigatorSchema)
    .array()
    .describe(
      'Names of the Principal Investigators who are the lead scientists or engineers for this project.',
    ),
  'programDirectors?': type(ProgramDirectorSchema)
    .array()
    .describe('Names of the Program Directors responsible for the management of this project.'),
  'programManagers?': type(ProgramManagerSchema)
    .array()
    .describe('Names of the Program Managers responsible for the management of this project.'),
  'projectManagers?': type(ProjectManagerSchema)
    .array()
    .describe('Names of the Project Managers responsible for the management of this project.'),
  'responsibleMissionDirectorateOrOffice?': type('string').describe(
    'The NASA Mission Directorate or Office that is the primary funding source for this project.',
  ),
  'responsibleProgram?': type('string').describe(
    'The NASA program that is the primary funding source for this project.',
  ),
  'startDate?': type('string').describe(
    'The month and year the project was authorized to proceed.',
  ),
  'status?': type('string').describe(
    'Indicates whether the project is currently active, completed, or canceled.',
  ),
  'supportedMissionType?': type('string').describe(
    'The supported mission type (Projected Mission, Planned Mission, or Pull).',
  ),
  'supportingOrganizations?': type(OrganizationSchema)
    .array()
    .describe(
      'The supporting organizations for this project that are conducting work on the project.',
    ),
  'technologyMaturityCurrent?': type('string').describe(
    'The current technology maturity (technology readiness level) of the project.',
  ),
  'technologyMaturityEnd?': type('string').describe(
    'The estimated technology maturity (technology readiness level) of the project at its end.',
  ),
  'technologyMaturityStart?': type('string').describe(
    'The technology maturity (technology readiness level) of the project at its beginning.',
  ),
  'title?': type('string').describe('Title of the project.'),
  'website?': type('string').describe('The URL for the associated website.'),
  'workLocations?': type(WorkLocationSchema)
    .array()
    .describe('States and territories with people performing work on this project.'),
}).describe(
  'Top-level TechPort object representing a NASA technology project and its associated data.',
)

export type Project = typeof ProjectSchema.infer

export const getApiHandler = defineHandler({})

export const getApiProjectsIdFormatHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      '.format': 'string',
    })['~standard'],
  },
  query: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getApiProjectsFormatHandler = defineHandler({
  param: { '~standard': type({ '.format': 'string' })['~standard'] },
  query: {
    '~standard': type({
      updatedSince: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      format: "'json' | 'xml'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'lastUpdated?': 'string',
    })['~standard'],
  },
})
