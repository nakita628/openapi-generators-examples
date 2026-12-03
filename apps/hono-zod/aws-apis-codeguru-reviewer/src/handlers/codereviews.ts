import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RepositoryAnalysisSchema, AnalysisTypesSchema } from '../components'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews',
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
        Name: z
          .string()
          .regex(/[a-zA-Z0-9-_]*/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
          }),
        RepositoryAssociationArn: z
          .string()
          .regex(
            /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .min(1)
          .max(1600)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
          }),
        Type: z
          .object({
            RepositoryAnalysis: z
              .intersection(
                RepositoryAnalysisSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
                  }),
              )
              .exactOptional(),
            AnalysisTypes: z
              .intersection(
                AnalysisTypesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
          }),
        ClientRequestToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/codereviews/:CodeReviewArn',
    sValidator(
      'param',
      z.object({
        CodeReviewArn: z
          .string()
          .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
          .min(1)
          .max(1600),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/codereviews/:CodeReviewArn/Recommendations',
    sValidator(
      'param',
      z.object({
        CodeReviewArn: z
          .string()
          .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
          .min(1)
          .max(1600),
      }),
    ),
    sValidator(
      'query',
      z.object({
        NextToken: z.string().min(1).max(2048).exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(300),
          )
          .exactOptional(),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
