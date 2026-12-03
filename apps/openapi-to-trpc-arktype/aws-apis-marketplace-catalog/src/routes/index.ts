import { initTRPC } from '@trpc/server'
import { CancelChangeSetCatalogChangeSetIdRouter } from './cancel-change-set-catalog-change-set-id'
import { DeleteResourcePolicyResourceArnRouter } from './delete-resource-policy-resource-arn'
import { DescribeChangeSetCatalogChangeSetIdRouter } from './describe-change-set-catalog-change-set-id'
import { DescribeEntityCatalogEntityIdRouter } from './describe-entity-catalog-entity-id'
import { GetResourcePolicyResourceArnRouter } from './get-resource-policy-resource-arn'
import { ListChangeSetsRouter } from './list-change-sets'
import { ListEntitiesRouter } from './list-entities'
import { ListTagsForResourceRouter } from './list-tags-for-resource'
import { PutResourcePolicyRouter } from './put-resource-policy'
import { StartChangeSetRouter } from './start-change-set'
import { TagResourceRouter } from './tag-resource'
import { UntagResourceRouter } from './untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  CancelChangeSetCatalogChangeSetId: CancelChangeSetCatalogChangeSetIdRouter,
  DeleteResourcePolicyResourceArn: DeleteResourcePolicyResourceArnRouter,
  DescribeChangeSetCatalogChangeSetId: DescribeChangeSetCatalogChangeSetIdRouter,
  DescribeEntityCatalogEntityId: DescribeEntityCatalogEntityIdRouter,
  GetResourcePolicyResourceArn: GetResourcePolicyResourceArnRouter,
  ListChangeSets: ListChangeSetsRouter,
  ListEntities: ListEntitiesRouter,
  ListTagsForResource: ListTagsForResourceRouter,
  PutResourcePolicy: PutResourcePolicyRouter,
  StartChangeSet: StartChangeSetRouter,
  TagResource: TagResourceRouter,
  UntagResource: UntagResourceRouter,
})
