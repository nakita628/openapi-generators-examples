import * as z from 'zod'

export const ExudeBeanSchema = z
  .object({ data: z.string().exactOptional(), links: z.array(z.string()).exactOptional() })
  .meta({ ref: 'ExudeBean' })

export type ExudeBean = z.infer<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = z
  .object({ data: z.string().exactOptional() })
  .meta({ ref: 'ExudeResponseBean' })

export type ExudeResponseBean = z.infer<typeof ExudeResponseBeanSchema>
