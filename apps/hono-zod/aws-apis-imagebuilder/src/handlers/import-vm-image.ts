import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema } from '../components'

export const importVmImageHandler = new Hono().put(
  '/ImportVmImage',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      name: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'The name of the base image that is created by the import process.' }),
      semanticVersion: z
        .string()
        .regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .meta({
          description:
            '<p>The semantic version to attach to the base image that was created during the import process. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Assignment:</b> For the first three nodes you can assign any positive integer value, including zero, with an upper limit of 2^30-1, or 1073741823 for each node. Image Builder automatically assigns the build number to the fourth node.</p> <p> <b>Patterns:</b> You can use any numeric pattern that adheres to the assignment requirements for the nodes that you can assign. For example, you might choose a software version pattern, such as 1.0.0, or a date, such as 2021.01.01.</p> </note>',
        }),
      description: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description: 'The description for the base image that is created by the import process.',
        })
        .exactOptional(),
      platform: z
        .enum(['Windows', 'Linux'])
        .meta({ description: 'The operating system platform for the imported VM.' }),
      osVersion: z
        .string()
        .min(1)
        .meta({ description: 'The operating system version for the imported VM.' })
        .exactOptional(),
      vmImportTaskId: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description:
            'The <code>importTaskId</code> (API) or <code>ImportTaskId</code> (CLI) from the Amazon EC2 VM import process. Image Builder retrieves information from the import process to pull in the AMI that is created from the VM source as the base image for your recipe.',
        }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Tags that are attached to the import resources.' })
        .exactOptional(),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({
          description:
            'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
