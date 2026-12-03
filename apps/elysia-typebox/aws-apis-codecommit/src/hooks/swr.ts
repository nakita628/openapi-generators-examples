import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository'] as const
}

export function getXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
  ] as const
}

export function getXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts'] as const
}

export function getXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
  ] as const
}

export function getXAmzTargetCodeCommit20150413BatchGetCommitsKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits'] as const
}

export function getXAmzTargetCodeCommit20150413BatchGetRepositoriesKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories'] as const
}

export function getXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate'] as const
}

export function getXAmzTargetCodeCommit20150413CreateBranchKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.CreateBranch'] as const
}

export function getXAmzTargetCodeCommit20150413CreateCommitKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.CreateCommit'] as const
}

export function getXAmzTargetCodeCommit20150413CreatePullRequestKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest'] as const
}

export function getXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule'] as const
}

export function getXAmzTargetCodeCommit20150413CreateRepositoryKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.CreateRepository'] as const
}

export function getXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit'] as const
}

export function getXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate'] as const
}

export function getXAmzTargetCodeCommit20150413DeleteBranchKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.DeleteBranch'] as const
}

export function getXAmzTargetCodeCommit20150413DeleteCommentContentKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent'] as const
}

export function getXAmzTargetCodeCommit20150413DeleteFileKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.DeleteFile'] as const
}

export function getXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule'] as const
}

export function getXAmzTargetCodeCommit20150413DeleteRepositoryKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.DeleteRepository'] as const
}

export function getXAmzTargetCodeCommit20150413DescribeMergeConflictsKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts'] as const
}

export function getXAmzTargetCodeCommit20150413DescribePullRequestEventsKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents'] as const
}

export function getXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
  ] as const
}

export function getXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules'] as const
}

export function getXAmzTargetCodeCommit20150413GetApprovalRuleTemplateKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate'] as const
}

export function getXAmzTargetCodeCommit20150413GetBlobKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetBlob'] as const
}

export function getXAmzTargetCodeCommit20150413GetBranchKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetBranch'] as const
}

export function getXAmzTargetCodeCommit20150413GetCommentKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetComment'] as const
}

export function getXAmzTargetCodeCommit20150413GetCommentReactionsKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions'] as const
}

export function getXAmzTargetCodeCommit20150413GetCommentsForComparedCommitKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit'] as const
}

export function getXAmzTargetCodeCommit20150413GetCommentsForPullRequestKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest'] as const
}

export function getXAmzTargetCodeCommit20150413GetCommitKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetCommit'] as const
}

export function getXAmzTargetCodeCommit20150413GetDifferencesKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetDifferences'] as const
}

export function getXAmzTargetCodeCommit20150413GetFileKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetFile'] as const
}

export function getXAmzTargetCodeCommit20150413GetFolderKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetFolder'] as const
}

export function getXAmzTargetCodeCommit20150413GetMergeCommitKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit'] as const
}

export function getXAmzTargetCodeCommit20150413GetMergeConflictsKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts'] as const
}

export function getXAmzTargetCodeCommit20150413GetMergeOptionsKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions'] as const
}

export function getXAmzTargetCodeCommit20150413GetPullRequestKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetPullRequest'] as const
}

export function getXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates'] as const
}

export function getXAmzTargetCodeCommit20150413GetPullRequestOverrideStateKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState'] as const
}

export function getXAmzTargetCodeCommit20150413GetRepositoryKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetRepository'] as const
}

export function getXAmzTargetCodeCommit20150413GetRepositoryTriggersKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers'] as const
}

export function getXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates'] as const
}

export function getXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
  ] as const
}

export function getXAmzTargetCodeCommit20150413ListBranchesKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.ListBranches'] as const
}

export function getXAmzTargetCodeCommit20150413ListPullRequestsKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.ListPullRequests'] as const
}

export function getXAmzTargetCodeCommit20150413ListRepositoriesKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.ListRepositories'] as const
}

export function getXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate'] as const
}

export function getXAmzTargetCodeCommit20150413ListTagsForResourceKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource'] as const
}

export function getXAmzTargetCodeCommit20150413MergeBranchesByFastForwardKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward'] as const
}

export function getXAmzTargetCodeCommit20150413MergeBranchesBySquashKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash'] as const
}

export function getXAmzTargetCodeCommit20150413MergeBranchesByThreeWayKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay'] as const
}

export function getXAmzTargetCodeCommit20150413MergePullRequestByFastForwardKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward'] as const
}

export function getXAmzTargetCodeCommit20150413MergePullRequestBySquashKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash'] as const
}

export function getXAmzTargetCodeCommit20150413MergePullRequestByThreeWayKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay'] as const
}

export function getXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules'] as const
}

export function getXAmzTargetCodeCommit20150413PostCommentForComparedCommitKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit'] as const
}

export function getXAmzTargetCodeCommit20150413PostCommentForPullRequestKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest'] as const
}

export function getXAmzTargetCodeCommit20150413PostCommentReplyKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.PostCommentReply'] as const
}

export function getXAmzTargetCodeCommit20150413PutCommentReactionKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction'] as const
}

export function getXAmzTargetCodeCommit20150413PutFileKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.PutFile'] as const
}

export function getXAmzTargetCodeCommit20150413PutRepositoryTriggersKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers'] as const
}

export function getXAmzTargetCodeCommit20150413TagResourceKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.TagResource'] as const
}

export function getXAmzTargetCodeCommit20150413TestRepositoryTriggersKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers'] as const
}

export function getXAmzTargetCodeCommit20150413UntagResourceKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UntagResource'] as const
}

export function getXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent'] as const
}

export function getXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription'] as const
}

export function getXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName'] as const
}

export function getXAmzTargetCodeCommit20150413UpdateCommentKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdateComment'] as const
}

export function getXAmzTargetCodeCommit20150413UpdateDefaultBranchKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch'] as const
}

export function getXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent'] as const
}

export function getXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState'] as const
}

export function getXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription'] as const
}

export function getXAmzTargetCodeCommit20150413UpdatePullRequestStatusKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus'] as const
}

export function getXAmzTargetCodeCommit20150413UpdatePullRequestTitleKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle'] as const
}

export function getXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription'] as const
}

export function getXAmzTargetCodeCommit20150413UpdateRepositoryNameKey() {
  return ['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName'] as const
}

export function getPostXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
    '/#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepository<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
    '/#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts',
    '/#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413BatchDescribeMergeConflicts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
    '/#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413BatchGetCommitsKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchGetCommits',
    '/#X-Amz-Target=CodeCommit_20150413.BatchGetCommits',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413BatchGetCommits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413BatchGetCommitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.BatchGetCommits'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413BatchGetRepositoriesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories',
    '/#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413BatchGetRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413BatchGetRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
    '/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413CreateApprovalRuleTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413CreateBranchKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateBranch',
    '/#X-Amz-Target=CodeCommit_20150413.CreateBranch',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413CreateBranch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413CreateBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.CreateBranch'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413CreateCommitKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateCommit',
    '/#X-Amz-Target=CodeCommit_20150413.CreateCommit',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413CreateCommit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413CreateCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.CreateCommit'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413CreatePullRequestKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
    '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413CreatePullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413CreatePullRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.CreatePullRequest'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
    '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413CreatePullRequestApprovalRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413CreateRepositoryKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateRepository',
    '/#X-Amz-Target=CodeCommit_20150413.CreateRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413CreateRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413CreateRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.CreateRepository'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit',
    '/#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DeleteBranchKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteBranch',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteBranch',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DeleteBranch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413DeleteBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.DeleteBranch'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DeleteCommentContentKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DeleteCommentContent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413DeleteCommentContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DeleteFileKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteFile',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteFile',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DeleteFile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413DeleteFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.DeleteFile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
    '/#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DeletePullRequestApprovalRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DeleteRepositoryKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteRepository',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DeleteRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413DeleteRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.DeleteRepository'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DescribeMergeConflictsKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
    '/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DescribeMergeConflicts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413DescribeMergeConflictsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DescribePullRequestEventsKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents',
    '/#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DescribePullRequestEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413DescribePullRequestEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
    '/#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepository<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
    '/#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetApprovalRuleTemplateKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate',
    '/#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetApprovalRuleTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetApprovalRuleTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetBlobKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetBlob',
    '/#X-Amz-Target=CodeCommit_20150413.GetBlob',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetBlob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetBlobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetBlob'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetBranchKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetBranch',
    '/#X-Amz-Target=CodeCommit_20150413.GetBranch',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetBranch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetBranch'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetCommentKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetComment',
    '/#X-Amz-Target=CodeCommit_20150413.GetComment',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetComment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetCommentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetComment'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetCommentReactionsKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
    '/#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetCommentReactions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetCommentReactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetCommentReactions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetCommentsForComparedCommitKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit',
    '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetCommentsForComparedCommit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetCommentsForComparedCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetCommentsForPullRequestKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest',
    '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetCommentsForPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetCommentsForPullRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetCommitKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetCommit',
    '/#X-Amz-Target=CodeCommit_20150413.GetCommit',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetCommit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetCommit'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetDifferencesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetDifferences',
    '/#X-Amz-Target=CodeCommit_20150413.GetDifferences',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetDifferences<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetDifferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetDifferences'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetFileKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetFile',
    '/#X-Amz-Target=CodeCommit_20150413.GetFile',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetFile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetFile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetFolderKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetFolder',
    '/#X-Amz-Target=CodeCommit_20150413.GetFolder',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetFolder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetFolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetFolder'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetMergeCommitKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetMergeCommit',
    '/#X-Amz-Target=CodeCommit_20150413.GetMergeCommit',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetMergeCommit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetMergeCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetMergeCommit'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetMergeConflictsKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
    '/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetMergeConflicts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetMergeConflictsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetMergeOptionsKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetMergeOptions',
    '/#X-Amz-Target=CodeCommit_20150413.GetMergeOptions',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetMergeOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetMergeOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetMergeOptions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetPullRequest',
    '/#X-Amz-Target=CodeCommit_20150413.GetPullRequest',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetPullRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetPullRequest'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
    '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetPullRequestApprovalStates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestOverrideStateKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
    '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetPullRequestOverrideState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetPullRequestOverrideStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetRepositoryKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetRepository',
    '/#X-Amz-Target=CodeCommit_20150413.GetRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetRepository'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413GetRepositoryTriggersKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers',
    '/#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413GetRepositoryTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413GetRepositoryTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
    '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413ListApprovalRuleTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413ListBranchesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListBranches',
    '/#X-Amz-Target=CodeCommit_20150413.ListBranches',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413ListBranches<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413ListBranchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.ListBranches'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413ListPullRequestsKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListPullRequests',
    '/#X-Amz-Target=CodeCommit_20150413.ListPullRequests',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413ListPullRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413ListPullRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.ListPullRequests'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413ListRepositoriesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListRepositories',
    '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413ListRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413ListRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.ListRepositories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    '/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListTagsForResource',
    '/#X-Amz-Target=CodeCommit_20150413.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesByFastForwardKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward',
    '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413MergeBranchesByFastForward<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413MergeBranchesByFastForwardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesBySquashKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash',
    '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413MergeBranchesBySquash<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413MergeBranchesBySquashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesByThreeWayKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
    '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413MergeBranchesByThreeWay<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413MergeBranchesByThreeWayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestByFastForwardKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
    '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413MergePullRequestByFastForward<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413MergePullRequestByFastForwardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestBySquashKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash',
    '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413MergePullRequestBySquash<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413MergePullRequestBySquashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestByThreeWayKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay',
    '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413MergePullRequestByThreeWay<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413MergePullRequestByThreeWayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
    '/#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413OverridePullRequestApprovalRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413PostCommentForComparedCommitKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
    '/#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413PostCommentForComparedCommit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413PostCommentForComparedCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413PostCommentForPullRequestKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest',
    '/#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413PostCommentForPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413PostCommentForPullRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413PostCommentReplyKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
    '/#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413PostCommentReply<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413PostCommentReplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.PostCommentReply'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413PutCommentReactionKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PutCommentReaction',
    '/#X-Amz-Target=CodeCommit_20150413.PutCommentReaction',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413PutCommentReaction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413PutCommentReactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.PutCommentReaction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413PutFileKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PutFile',
    '/#X-Amz-Target=CodeCommit_20150413.PutFile',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413PutFile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413PutFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.PutFile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413PutRepositoryTriggersKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers',
    '/#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413PutRepositoryTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413PutRepositoryTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413TagResourceKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.TagResource',
    '/#X-Amz-Target=CodeCommit_20150413.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.TagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413TestRepositoryTriggersKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
    '/#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413TestRepositoryTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413TestRepositoryTriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UntagResourceKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UntagResource',
    '/#X-Amz-Target=CodeCommit_20150413.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdateCommentKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateComment',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateComment',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdateComment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdateCommentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdateComment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdateDefaultBranchKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdateDefaultBranch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdateDefaultBranchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdatePullRequestDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestStatusKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdatePullRequestStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdatePullRequestStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestTitleKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdatePullRequestTitle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdatePullRequestTitleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdateRepositoryDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetCodeCommit20150413UpdateRepositoryNameKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName',
    'POST',
  ] as const
}

export function usePostXAmzTargetCodeCommit20150413UpdateRepositoryName<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetCodeCommit20150413UpdateRepositoryNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
