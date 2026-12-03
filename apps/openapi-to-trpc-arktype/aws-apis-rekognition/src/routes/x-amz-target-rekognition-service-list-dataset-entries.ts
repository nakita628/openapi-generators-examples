import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DatasetArnSchema,
  DatasetLabelsSchema,
  HasErrorsSchema,
  IsLabeledSchema,
  ListDatasetEntriesResponseSchema,
  QueryStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListDatasetEntriesRouter = t.router({
  postXAmzTargetRekognitionServiceListDatasetEntries: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        DatasetArn: type(DatasetArnSchema).and(
          type('unknown').describe(
            ' The Amazon Resource Name (ARN) for the dataset that you want to use. ',
          ),
        ),
        'ContainsLabels?': type(DatasetLabelsSchema).and(
          type('unknown').describe(
            'Specifies a label filter for the response. The response includes an entry only if one or more of the labels in <code>ContainsLabels</code> exist in the entry. ',
          ),
        ),
        'Labeled?': type(IsLabeledSchema).and(
          type('unknown').describe(
            " Specify <code>true</code> to get only the JSON Lines where the image is labeled. Specify <code>false</code> to get only the JSON Lines where the image isn't labeled. If you don't specify <code>Labeled</code>, <code>ListDatasetEntries</code> returns JSON Lines for labeled and unlabeled images. ",
          ),
        ),
        'SourceRefContains?': type(QueryStringSchema).and(
          type('unknown').describe(
            'If specified, <code>ListDatasetEntries</code> only returns JSON Lines where the value of <code>SourceRefContains</code> is part of the <code>source-ref</code> field. The <code>source-ref</code> field contains the Amazon S3 location of the image. You can use <code>SouceRefContains</code> for tasks such as getting the JSON Line for a single image, or gettting JSON Lines for all images within a specific folder.',
          ),
        ),
        'HasErrors?': type(HasErrorsSchema).and(
          type('unknown').describe(
            'Specifies an error filter for the response. Specify <code>True</code> to only include entries that have errors. ',
          ),
        ),
      }),
    )
    .output(ListDatasetEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
