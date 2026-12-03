import { Type, type Static } from 'typebox'

export const CloseoutDocumentSchema = Type.String({
  ref: 'closeoutDocument',
  description:
    'Represents a file hyperlink or external hyperlink to a project closeout final report artifact.',
})

export type CloseoutDocument = Static<typeof CloseoutDocumentSchema>

export const CoInvestigatorSchema = Type.String({
  ref: 'coInvestigator',
  description: 'The name of an investigator who is a scientist or engineer for an project.',
})

export type CoInvestigator = Static<typeof CoInvestigatorSchema>

export const DestinationSchema = Type.String({
  ref: 'destination',
  description:
    'Represents a destination towards which the technology on this project helps advance the Agency goals.',
})

export type Destination = Static<typeof DestinationSchema>

export const FileSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the file.' })),
    size: Type.Optional(Type.String({ description: 'The size of the file in bytes.' })),
    url: Type.Optional(
      Type.String({
        description: 'The TechPort URL at which the file is accessible for download.',
      }),
    ),
  },
  { ref: 'file', description: 'Represents a file associated with a library item.' },
)

export type File = Static<typeof FileSchema>

export const LibraryItemSchema = Type.Object(
  {
    completionDate: Type.Optional(
      Type.String({ description: 'Date the library item was completed.' }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the library item.' })),
    externalUrl: Type.Optional(Type.String({ description: 'External URL for the library item.' })),
    files: Type.Optional(
      Type.Array(FileSchema, { description: 'List of files associated with the library item.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the library item.' })),
    publishedBy: Type.Optional(Type.String({ description: 'Publisher of the library item.' })),
    publishedDate: Type.Optional(
      Type.String({ description: 'Date the library item was published.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the library item' })),
    type: Type.Optional(
      Type.String({ description: 'Identifies the type of library item, e.g. Image' }),
    ),
  },
  {
    ref: 'libraryItem',
    description: 'Represents a specific library item that is part of this project.',
  },
)

export type LibraryItem = Static<typeof LibraryItemSchema>

export const OrganizationSchema = Type.Object(
  {
    acronym: Type.Optional(Type.String({ description: 'The acronym of the organization.' })),
    city: Type.Optional(
      Type.String({ description: 'The city in which the organization is located.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the organization.' })),
    state: Type.Optional(
      Type.String({ description: 'The state in which the organization is located.' }),
    ),
  },
  { ref: 'organization', description: 'A NASA center/facility associated with an project.' },
)

export type Organization = Static<typeof OrganizationSchema>

export const PrincipalInvestigatorSchema = Type.String({
  ref: 'principalInvestigator',
  description:
    'The name of the Principal Investigator who is a lead scientist or engineer for an project.',
})

export type PrincipalInvestigator = Static<typeof PrincipalInvestigatorSchema>

export const ProgramDirectorSchema = Type.String({
  ref: 'programDirector',
  description: 'The name of a Program Director responsible for management of an project.',
})

export type ProgramDirector = Static<typeof ProgramDirectorSchema>

export const ProgramManagerSchema = Type.String({
  ref: 'programManager',
  description: 'The name of a Program Manager responsible for management of an project.',
})

export type ProgramManager = Static<typeof ProgramManagerSchema>

export const TechnologyAreaSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'The code identifier for the Technology Area.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the Technology Area.' })),
    name: Type.Optional(Type.String({ description: 'The name of the Technology Area.' })),
  },
  {
    ref: 'technologyArea',
    description:
      'The Technology Area for a given technology that corresponds to the NASA Technology Roadmap.',
  },
)

export type TechnologyArea = Static<typeof TechnologyAreaSchema>

export const ProjectManagerSchema = Type.String({
  ref: 'projectManager',
  description: 'The name of a Project Manager responsible for management of an project.',
})

export type ProjectManager = Static<typeof ProjectManagerSchema>

export const WorkLocationSchema = Type.String({
  ref: 'workLocation',
  description: 'A state/territory where work on this project is performed.',
})

export type WorkLocation = Static<typeof WorkLocationSchema>

export const ProjectSchema = Type.Object(
  {
    acronym: Type.Optional(Type.String({ description: 'Abbreviated name of the project.' })),
    additionalTas: Type.Optional(
      Type.Array(TechnologyAreaSchema, {
        description:
          'List of additional and cross-cutting technology areas associated with the project.',
      }),
    ),
    benefits: Type.Optional(
      Type.String({
        description:
          'Describes the benefits offered to NASA funded and planned missions, unfunded or planned missions, commercial space industry, and to the nation.',
      }),
    ),
    closeoutDocuments: Type.Optional(
      Type.Array(CloseoutDocumentSchema, {
        description:
          'List of document files or links to the project final report closeout documentation.',
      }),
    ),
    closeoutSummary: Type.Optional(
      Type.String({ description: 'The project closeout summary excerpt.' }),
    ),
    coFundingPartners: Type.Optional(
      Type.Array(OrganizationSchema, {
        description:
          'Other government agencies, NASA Mission Directoratres, universities, or commercial entities performing contributing resources to this project.',
      }),
    ),
    coInvestigators: Type.Optional(
      Type.Array(CoInvestigatorSchema, {
        description:
          'Names of the additional investigators who are scientists or engineers for this project.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A detailed description of the project.' }),
    ),
    destinations: Type.Optional(
      Type.Array(DestinationSchema, {
        description: 'List of the NASA destinations the technology on this project helps achieve.',
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        description: 'The month and year the project is expected to complete its work.',
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the project.' })),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'ISO 8601 full-date in the format YYYY-MM-DD describing the last time this project was updated.',
      }),
    ),
    leadOrganization: Type.Optional(OrganizationSchema),
    libraryItems: Type.Optional(
      Type.Array(LibraryItemSchema, {
        description: 'List of library items in the project library.',
      }),
    ),
    primaryTas: Type.Optional(
      Type.Array(TechnologyAreaSchema, {
        description:
          'List of primary technolgy areas (from the NASA Technology Roadmap) associated with the project.',
      }),
    ),
    principalInvestigators: Type.Optional(
      Type.Array(PrincipalInvestigatorSchema, {
        description:
          'Names of the Principal Investigators who are the lead scientists or engineers for this project.',
      }),
    ),
    programDirectors: Type.Optional(
      Type.Array(ProgramDirectorSchema, {
        description:
          'Names of the Program Directors responsible for the management of this project.',
      }),
    ),
    programManagers: Type.Optional(
      Type.Array(ProgramManagerSchema, {
        description:
          'Names of the Program Managers responsible for the management of this project.',
      }),
    ),
    projectManagers: Type.Optional(
      Type.Array(ProjectManagerSchema, {
        description:
          'Names of the Project Managers responsible for the management of this project.',
      }),
    ),
    responsibleMissionDirectorateOrOffice: Type.Optional(
      Type.String({
        description:
          'The NASA Mission Directorate or Office that is the primary funding source for this project.',
      }),
    ),
    responsibleProgram: Type.Optional(
      Type.String({
        description: 'The NASA program that is the primary funding source for this project.',
      }),
    ),
    startDate: Type.Optional(
      Type.String({ description: 'The month and year the project was authorized to proceed.' }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Indicates whether the project is currently active, completed, or canceled.',
      }),
    ),
    supportedMissionType: Type.Optional(
      Type.String({
        description: 'The supported mission type (Projected Mission, Planned Mission, or Pull).',
      }),
    ),
    supportingOrganizations: Type.Optional(
      Type.Array(OrganizationSchema, {
        description:
          'The supporting organizations for this project that are conducting work on the project.',
      }),
    ),
    technologyMaturityCurrent: Type.Optional(
      Type.String({
        description: 'The current technology maturity (technology readiness level) of the project.',
      }),
    ),
    technologyMaturityEnd: Type.Optional(
      Type.String({
        description:
          'The estimated technology maturity (technology readiness level) of the project at its end.',
      }),
    ),
    technologyMaturityStart: Type.Optional(
      Type.String({
        description:
          'The technology maturity (technology readiness level) of the project at its beginning.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the project.' })),
    website: Type.Optional(Type.String({ description: 'The URL for the associated website.' })),
    workLocations: Type.Optional(
      Type.Array(WorkLocationSchema, {
        description: 'States and territories with people performing work on this project.',
      }),
    ),
  },
  {
    ref: 'project',
    description:
      'Top-level TechPort object representing a NASA technology project and its associated data.',
  },
)

export type Project = Static<typeof ProjectSchema>
