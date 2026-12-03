import * as z from 'zod'

export const APIKeyInfoSchema = z
  .object({
    customer_email: z.string().meta({ description: 'State' }).exactOptional(),
    customer_name: z.string().meta({ description: 'State' }).exactOptional(),
    expires: z.string().meta({ description: 'State' }).exactOptional(),
    item_id: z.string().meta({ description: 'State' }).exactOptional(),
    item_name: z.string().meta({ description: 'State' }).exactOptional(),
    license: z.string().meta({ description: 'State' }).exactOptional(),
    license_limit: z.string().meta({ description: 'State' }).exactOptional(),
    price_id: z.string().meta({ description: 'State' }).exactOptional(),
    success: z.string().meta({ description: 'State' }).exactOptional(),
  })
  .meta({ ref: 'API_Key_Info' })

export type APIKeyInfo = z.infer<typeof APIKeyInfoSchema>

export const MXRecordsSchema = z
  .object({
    exchange: z.string().meta({ description: 'MX domain' }).exactOptional(),
    priority: z.int().exactOptional(),
  })
  .meta({ ref: 'MX_records' })

export type MXRecords = z.infer<typeof MXRecordsSchema>

export const DomainsSchema = z
  .object({
    A: z.array(z.string().meta({ description: 'A record' })).exactOptional(),
    CNAME: z.array(z.string().meta({ description: 'CNAME record' })).exactOptional(),
    MX: z.array(MXRecordsSchema).exactOptional(),
    NS: z.array(z.string().meta({ description: 'NS record' })).exactOptional(),
    TXT: z.array(z.string().meta({ description: 'TXT record' })).exactOptional(),
    country: z.string().meta({ description: 'Hosting Country' }).exactOptional(),
    create_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Domain creation date' })
      .exactOptional(),
    domain: z.string().meta({ description: 'Domain name' }).exactOptional(),
    isDead: z.string().meta({ description: 'If Domain is Dead' }).exactOptional(),
    update_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Domain last update date' })
      .exactOptional(),
  })
  .meta({ ref: 'Domains' })

export type Domains = z.infer<typeof DomainsSchema>

export const ResponseParametersSchema = z
  .object({
    next_page: z.string().meta({ description: 'Next page id' }).exactOptional(),
    time: z.string().meta({ description: 'Time took' }),
    total: z.int().meta({ description: 'Total days reported' }).exactOptional(),
  })
  .meta({ ref: 'Response_Parameters' })

export type ResponseParameters = z.infer<typeof ResponseParametersSchema>

export const SearchResultsSchema = z
  .intersection(
    ResponseParametersSchema,
    z.object({ domains: z.array(DomainsSchema).exactOptional() }),
  )
  .meta({ ref: 'Search_Results' })

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const UpdateModelSchema = z
  .object({
    added: z.string().meta({ description: 'Updates added list' }).exactOptional(),
    added_download: z.string().meta({ description: 'Download link for added' }).exactOptional(),
    date: z.string().meta({ description: 'Update date' }).exactOptional(),
    deleted: z.string().meta({ description: 'Updates deleted list' }).exactOptional(),
    deleted_download: z.string().meta({ description: 'Download link for deleted' }).exactOptional(),
  })
  .meta({ ref: 'Update_model' })

export type UpdateModel = z.infer<typeof UpdateModelSchema>

export const ZoneInfoSchema = z
  .object({
    description: z.array(z.string().meta({ description: 'Sub TLDs included' })).exactOptional(),
    in_bundles: z.array(z.string().meta({ description: 'Sub TLDs included' })).exactOptional(),
    includes: z.array(z.string().meta({ description: 'Sub TLDs included' })).exactOptional(),
    type: z.string().meta({ description: 'TLD type' }),
    zone: z.string().meta({ description: 'TLD name' }),
  })
  .meta({ ref: 'Zone_info' })

export type ZoneInfo = z.infer<typeof ZoneInfoSchema>

export const ZoneStatisticsSchema = z
  .object({
    date: z.iso.datetime({ offset: true }).meta({ description: 'Report Date' }),
    dec: z.int().meta({ description: 'Increase' }),
    inc: z.int().meta({ description: 'Decrease' }),
    total: z.int().meta({ description: 'Total number of records' }),
    zone: z.string().meta({ description: 'TLD name' }),
  })
  .meta({ ref: 'Zone_statistics' })

export type ZoneStatistics = z.infer<typeof ZoneStatisticsSchema>

export const ZoneStatsSchema = z
  .intersection(
    ResponseParametersSchema,
    z.object({ statistics: z.array(ZoneStatisticsSchema).exactOptional() }),
  )
  .meta({ ref: 'Zone_stats' })

export type ZoneStats = z.infer<typeof ZoneStatsSchema>

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }
