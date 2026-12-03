import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CloseoutDocumentSchema = z
  .string()
  .meta({
    description:
      'Represents a file hyperlink or external hyperlink to a project closeout final report artifact.',
  })

export type CloseoutDocument = z.infer<typeof CloseoutDocumentSchema>

export const CoInvestigatorSchema = z
  .string()
  .meta({
    description: 'The name of an investigator who is a scientist or engineer for an project.',
  })

export type CoInvestigator = z.infer<typeof CoInvestigatorSchema>

export const DestinationSchema = z
  .string()
  .meta({
    description:
      'Represents a destination towards which the technology on this project helps advance the Agency goals.',
  })

export type Destination = z.infer<typeof DestinationSchema>

export const FileSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the file.' })
      .exactOptional(),
    size: z.string().meta({ description: 'The size of the file in bytes.' }).exactOptional(),
    url: z
      .string()
      .meta({ description: 'The TechPort URL at which the file is accessible for download.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a file associated with a library item.' })

export type File = z.infer<typeof FileSchema>

export const LibraryItemSchema = z
  .object({
    completionDate: z
      .string()
      .meta({ description: 'Date the library item was completed.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the library item.' })
      .exactOptional(),
    externalUrl: z
      .string()
      .meta({ description: 'External URL for the library item.' })
      .exactOptional(),
    files: z
      .array(FileSchema)
      .meta({ description: 'List of files associated with the library item.' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the library item.' })
      .exactOptional(),
    publishedBy: z.string().meta({ description: 'Publisher of the library item.' }).exactOptional(),
    publishedDate: z
      .string()
      .meta({ description: 'Date the library item was published.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the library item' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Identifies the type of library item, e.g. Image' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a specific library item that is part of this project.' })

export type LibraryItem = z.infer<typeof LibraryItemSchema>

export const OrganizationSchema = z
  .object({
    acronym: z.string().meta({ description: 'The acronym of the organization.' }).exactOptional(),
    city: z
      .string()
      .meta({ description: 'The city in which the organization is located.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the organization.' }).exactOptional(),
    state: z
      .string()
      .meta({ description: 'The state in which the organization is located.' })
      .exactOptional(),
  })
  .meta({ description: 'A NASA center/facility associated with an project.' })

export type Organization = z.infer<typeof OrganizationSchema>

export const PrincipalInvestigatorSchema = z
  .string()
  .meta({
    description:
      'The name of the Principal Investigator who is a lead scientist or engineer for an project.',
  })

export type PrincipalInvestigator = z.infer<typeof PrincipalInvestigatorSchema>

export const ProgramDirectorSchema = z
  .string()
  .meta({ description: 'The name of a Program Director responsible for management of an project.' })

export type ProgramDirector = z.infer<typeof ProgramDirectorSchema>

export const ProgramManagerSchema = z
  .string()
  .meta({ description: 'The name of a Program Manager responsible for management of an project.' })

export type ProgramManager = z.infer<typeof ProgramManagerSchema>

export const TechnologyAreaSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The code identifier for the Technology Area.' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the Technology Area.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the Technology Area.' }).exactOptional(),
  })
  .meta({
    description:
      'The Technology Area for a given technology that corresponds to the NASA Technology Roadmap.',
  })

export type TechnologyArea = z.infer<typeof TechnologyAreaSchema>

export const ProjectManagerSchema = z
  .string()
  .meta({ description: 'The name of a Project Manager responsible for management of an project.' })

export type ProjectManager = z.infer<typeof ProjectManagerSchema>

export const WorkLocationSchema = z
  .string()
  .meta({ description: 'A state/territory where work on this project is performed.' })

export type WorkLocation = z.infer<typeof WorkLocationSchema>

export const ProjectSchema = z
  .object({
    acronym: z.string().meta({ description: 'Abbreviated name of the project.' }).exactOptional(),
    additionalTas: z
      .array(TechnologyAreaSchema)
      .meta({
        description:
          'List of additional and cross-cutting technology areas associated with the project.',
      })
      .exactOptional(),
    benefits: z
      .string()
      .meta({
        description:
          'Describes the benefits offered to NASA funded and planned missions, unfunded or planned missions, commercial space industry, and to the nation.',
      })
      .exactOptional(),
    closeoutDocuments: z
      .array(CloseoutDocumentSchema)
      .meta({
        description:
          'List of document files or links to the project final report closeout documentation.',
      })
      .exactOptional(),
    closeoutSummary: z
      .string()
      .meta({ description: 'The project closeout summary excerpt.' })
      .exactOptional(),
    coFundingPartners: z
      .array(OrganizationSchema)
      .meta({
        description:
          'Other government agencies, NASA Mission Directoratres, universities, or commercial entities performing contributing resources to this project.',
      })
      .exactOptional(),
    coInvestigators: z
      .array(CoInvestigatorSchema)
      .meta({
        description:
          'Names of the additional investigators who are scientists or engineers for this project.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A detailed description of the project.' })
      .exactOptional(),
    destinations: z
      .array(DestinationSchema)
      .meta({
        description: 'List of the NASA destinations the technology on this project helps achieve.',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ description: 'The month and year the project is expected to complete its work.' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unique identifier for the project.' })
      .exactOptional(),
    lastUpdated: z.iso
      .date()
      .meta({
        description:
          'ISO 8601 full-date in the format YYYY-MM-DD describing the last time this project was updated.',
      })
      .exactOptional(),
    leadOrganization: OrganizationSchema.exactOptional(),
    libraryItems: z
      .array(LibraryItemSchema)
      .meta({ description: 'List of library items in the project library.' })
      .exactOptional(),
    primaryTas: z
      .array(TechnologyAreaSchema)
      .meta({
        description:
          'List of primary technolgy areas (from the NASA Technology Roadmap) associated with the project.',
      })
      .exactOptional(),
    principalInvestigators: z
      .array(PrincipalInvestigatorSchema)
      .meta({
        description:
          'Names of the Principal Investigators who are the lead scientists or engineers for this project.',
      })
      .exactOptional(),
    programDirectors: z
      .array(ProgramDirectorSchema)
      .meta({
        description:
          'Names of the Program Directors responsible for the management of this project.',
      })
      .exactOptional(),
    programManagers: z
      .array(ProgramManagerSchema)
      .meta({
        description:
          'Names of the Program Managers responsible for the management of this project.',
      })
      .exactOptional(),
    projectManagers: z
      .array(ProjectManagerSchema)
      .meta({
        description:
          'Names of the Project Managers responsible for the management of this project.',
      })
      .exactOptional(),
    responsibleMissionDirectorateOrOffice: z
      .string()
      .meta({
        description:
          'The NASA Mission Directorate or Office that is the primary funding source for this project.',
      })
      .exactOptional(),
    responsibleProgram: z
      .string()
      .meta({
        description: 'The NASA program that is the primary funding source for this project.',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ description: 'The month and year the project was authorized to proceed.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Indicates whether the project is currently active, completed, or canceled.',
      })
      .exactOptional(),
    supportedMissionType: z
      .string()
      .meta({
        description: 'The supported mission type (Projected Mission, Planned Mission, or Pull).',
      })
      .exactOptional(),
    supportingOrganizations: z
      .array(OrganizationSchema)
      .meta({
        description:
          'The supporting organizations for this project that are conducting work on the project.',
      })
      .exactOptional(),
    technologyMaturityCurrent: z
      .string()
      .meta({
        description: 'The current technology maturity (technology readiness level) of the project.',
      })
      .exactOptional(),
    technologyMaturityEnd: z
      .string()
      .meta({
        description:
          'The estimated technology maturity (technology readiness level) of the project at its end.',
      })
      .exactOptional(),
    technologyMaturityStart: z
      .string()
      .meta({
        description:
          'The technology maturity (technology readiness level) of the project at its beginning.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the project.' }).exactOptional(),
    website: z
      .string()
      .meta({ description: 'The URL for the associated website.' })
      .exactOptional(),
    workLocations: z
      .array(WorkLocationSchema)
      .meta({ description: 'States and territories with people performing work on this project.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Top-level TechPort object representing a NASA technology project and its associated data.',
  })

export type Project = z.infer<typeof ProjectSchema>

export const getApiHandler = defineHandler({})

export const getApiProjectsIdFormatHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), '.format': z.string() }),
  query: z.object({ format: z.enum(['json', 'xml']).default('xml') }),
  response: ProjectSchema,
})

export const getApiProjectsFormatHandler = defineHandler({
  param: z.object({ '.format': z.string() }),
  query: z.object({ updatedSince: z.iso.date(), format: z.enum(['json', 'xml']).default('json') }),
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    lastUpdated: z.string().exactOptional(),
  }),
})
