import * as z from 'zod'

export const ErrorSchema = z
  .object({ code: z.int32().exactOptional(), message: z.string().exactOptional() })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const OpeningTimeSchema = z.array(z.string()).meta({ ref: 'OpeningTime' })

export type OpeningTime = z.infer<typeof OpeningTimeSchema>

export const TravelCenterSchema = z
  .object({
    address: z.string().meta({ description: 'Street address of travel center' }).exactOptional(),
    city: z.string().meta({ description: 'City of travel center' }).exactOptional(),
    id: z.int().meta({ description: 'Identifying number' }).exactOptional(),
    lat: z.number().meta({ description: 'Latitude of travel center location' }).exactOptional(),
    lon: z.number().meta({ description: 'Longitude of travel center location' }).exactOptional(),
    name: z.string().meta({ description: 'Name of travel center' }).exactOptional(),
    openingTimes: z
      .object({
        fri: OpeningTimeSchema.exactOptional(),
        mon: OpeningTimeSchema.exactOptional(),
        sat: OpeningTimeSchema.exactOptional(),
        sun: OpeningTimeSchema.exactOptional(),
        thu: OpeningTimeSchema.exactOptional(),
        tue: OpeningTimeSchema.exactOptional(),
        wed: OpeningTimeSchema.exactOptional(),
      })
      .meta({ description: 'Opening times of the travel center, ordered by week day' })
      .exactOptional(),
    postCode: z.string().meta({ description: 'Post code of travel center' }).exactOptional(),
    type: z
      .enum(['Reisezentrum', 'Mobility Center'])
      .meta({ description: 'Type of travel center' })
      .exactOptional(),
  })
  .meta({ ref: 'TravelCenter' })

export type TravelCenter = z.infer<typeof TravelCenterSchema>

export const TravelCenterListSchema = z.array(TravelCenterSchema).meta({ ref: 'TravelCenterList' })

export type TravelCenterList = z.infer<typeof TravelCenterListSchema>
