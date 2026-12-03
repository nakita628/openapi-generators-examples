import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
    '/#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepository<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
    '/#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts',
    '/#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413BatchDescribeMergeConflicts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413BatchDescribeMergeConflictsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
    '/#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413BatchGetCommitsMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchGetCommits',
    '/#X-Amz-Target=CodeCommit_20150413.BatchGetCommits',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413BatchGetCommitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413BatchGetCommitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.BatchGetCommits'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413BatchGetCommits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetCommits']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413BatchGetCommitsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413BatchGetRepositoriesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories',
    '/#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413BatchGetRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413BatchGetRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413BatchGetRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413BatchGetRepositoriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
    '/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413CreateApprovalRuleTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413CreateApprovalRuleTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413CreateBranchMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateBranch',
    '/#X-Amz-Target=CodeCommit_20150413.CreateBranch',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413CreateBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413CreateBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.CreateBranch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413CreateBranch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateBranch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413CreateBranchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413CreateCommitMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateCommit',
    '/#X-Amz-Target=CodeCommit_20150413.CreateCommit',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413CreateCommitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413CreateCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.CreateCommit'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413CreateCommit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateCommit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413CreateCommitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413CreatePullRequestMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
    '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413CreatePullRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413CreatePullRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.CreatePullRequest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413CreatePullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequest']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413CreatePullRequestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
    '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413CreatePullRequestApprovalRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413CreatePullRequestApprovalRuleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413CreateRepositoryMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateRepository',
    '/#X-Amz-Target=CodeCommit_20150413.CreateRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413CreateRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413CreateRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.CreateRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413CreateRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413CreateRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit',
    '/#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DeleteBranchMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteBranch',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteBranch',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DeleteBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413DeleteBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.DeleteBranch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DeleteBranch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteBranch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413DeleteBranchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DeleteCommentContentMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DeleteCommentContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413DeleteCommentContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DeleteCommentContent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413DeleteCommentContentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DeleteFileMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteFile',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteFile',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DeleteFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413DeleteFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.DeleteFile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DeleteFile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteFile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413DeleteFileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
    '/#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DeletePullRequestApprovalRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413DeletePullRequestApprovalRuleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DeleteRepositoryMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DeleteRepository',
    '/#X-Amz-Target=CodeCommit_20150413.DeleteRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DeleteRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413DeleteRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.DeleteRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DeleteRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DeleteRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413DeleteRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DescribeMergeConflictsMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
    '/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DescribeMergeConflictsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413DescribeMergeConflictsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DescribeMergeConflicts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413DescribeMergeConflictsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DescribePullRequestEventsMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents',
    '/#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DescribePullRequestEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413DescribePullRequestEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DescribePullRequestEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413DescribePullRequestEventsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
    '/#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepository<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
    '/#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRulesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetApprovalRuleTemplateMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate',
    '/#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetApprovalRuleTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetApprovalRuleTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetApprovalRuleTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413GetApprovalRuleTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetBlobMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetBlob',
    '/#X-Amz-Target=CodeCommit_20150413.GetBlob',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetBlobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetBlobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetBlob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetBlob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBlob']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetBlobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetBranchMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetBranch',
    '/#X-Amz-Target=CodeCommit_20150413.GetBranch',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetBranch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetBranch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetBranch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetBranchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetCommentMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetComment',
    '/#X-Amz-Target=CodeCommit_20150413.GetComment',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetCommentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetComment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetComment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetComment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetCommentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetCommentReactionsMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
    '/#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetCommentReactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetCommentReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetCommentReactions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetCommentReactions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentReactions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetCommentReactionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetCommentsForComparedCommitMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit',
    '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetCommentsForComparedCommitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetCommentsForComparedCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetCommentsForComparedCommit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413GetCommentsForComparedCommitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetCommentsForPullRequestMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest',
    '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetCommentsForPullRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetCommentsForPullRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetCommentsForPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413GetCommentsForPullRequestMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetCommitMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetCommit',
    '/#X-Amz-Target=CodeCommit_20150413.GetCommit',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetCommitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetCommit'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetCommit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetCommit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetCommitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetDifferencesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetDifferences',
    '/#X-Amz-Target=CodeCommit_20150413.GetDifferences',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetDifferencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetDifferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetDifferences'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetDifferences<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetDifferences']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetDifferencesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetFileMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetFile',
    '/#X-Amz-Target=CodeCommit_20150413.GetFile',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetFile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetFile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetFileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetFolderMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetFolder',
    '/#X-Amz-Target=CodeCommit_20150413.GetFolder',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetFolderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetFolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetFolder'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetFolder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetFolder']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetFolderMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetMergeCommitMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetMergeCommit',
    '/#X-Amz-Target=CodeCommit_20150413.GetMergeCommit',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetMergeCommitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetMergeCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetMergeCommit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeCommit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetMergeCommitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetMergeConflictsMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
    '/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetMergeConflictsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetMergeConflictsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetMergeConflicts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetMergeConflictsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetMergeOptionsMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetMergeOptions',
    '/#X-Amz-Target=CodeCommit_20150413.GetMergeOptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetMergeOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetMergeOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetMergeOptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetMergeOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetMergeOptions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetMergeOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetPullRequest',
    '/#X-Amz-Target=CodeCommit_20150413.GetPullRequest',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetPullRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetPullRequest'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequest']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetPullRequestMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
    '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetPullRequestApprovalStates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413GetPullRequestApprovalStatesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestOverrideStateMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
    '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetPullRequestOverrideStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetPullRequestOverrideStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetPullRequestOverrideState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413GetPullRequestOverrideStateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetRepositoryMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetRepository',
    '/#X-Amz-Target=CodeCommit_20150413.GetRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.GetRepository'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413GetRepositoryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413GetRepositoryTriggersMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers',
    '/#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413GetRepositoryTriggersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413GetRepositoryTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413GetRepositoryTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413GetRepositoryTriggersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
    '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413ListApprovalRuleTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413ListApprovalRuleTemplatesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413ListBranchesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListBranches',
    '/#X-Amz-Target=CodeCommit_20150413.ListBranches',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413ListBranchesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413ListBranchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.ListBranches'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413ListBranches<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListBranches']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413ListBranchesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413ListPullRequestsMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListPullRequests',
    '/#X-Amz-Target=CodeCommit_20150413.ListPullRequests',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413ListPullRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413ListPullRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.ListPullRequests'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413ListPullRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListPullRequests']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413ListPullRequestsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413ListRepositoriesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListRepositories',
    '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413ListRepositoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413ListRepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.ListRepositories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413ListRepositories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositories']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413ListRepositoriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    '/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.ListTagsForResource',
    '/#X-Amz-Target=CodeCommit_20150413.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413ListTagsForResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesByFastForwardMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward',
    '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesByFastForwardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413MergeBranchesByFastForwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413MergeBranchesByFastForward<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413MergeBranchesByFastForwardMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesBySquashMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash',
    '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesBySquashMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413MergeBranchesBySquashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413MergeBranchesBySquash<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413MergeBranchesBySquashMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesByThreeWayMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
    '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413MergeBranchesByThreeWayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413MergeBranchesByThreeWayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413MergeBranchesByThreeWay<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413MergeBranchesByThreeWayMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestByFastForwardMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
    '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestByFastForwardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413MergePullRequestByFastForwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413MergePullRequestByFastForward<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413MergePullRequestByFastForwardMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestBySquashMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash',
    '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestBySquashMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413MergePullRequestBySquashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413MergePullRequestBySquash<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413MergePullRequestBySquashMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestByThreeWayMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay',
    '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413MergePullRequestByThreeWayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413MergePullRequestByThreeWayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413MergePullRequestByThreeWay<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413MergePullRequestByThreeWayMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
    '/#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413OverridePullRequestApprovalRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413OverridePullRequestApprovalRulesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413PostCommentForComparedCommitMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
    '/#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413PostCommentForComparedCommitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413PostCommentForComparedCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413PostCommentForComparedCommit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413PostCommentForComparedCommitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413PostCommentForPullRequestMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest',
    '/#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413PostCommentForPullRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413PostCommentForPullRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413PostCommentForPullRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413PostCommentForPullRequestMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413PostCommentReplyMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
    '/#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413PostCommentReplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413PostCommentReplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.PostCommentReply'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413PostCommentReply<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PostCommentReply']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413PostCommentReplyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413PutCommentReactionMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PutCommentReaction',
    '/#X-Amz-Target=CodeCommit_20150413.PutCommentReaction',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413PutCommentReactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413PutCommentReactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.PutCommentReaction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413PutCommentReaction<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutCommentReaction']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413PutCommentReactionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413PutFileMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PutFile',
    '/#X-Amz-Target=CodeCommit_20150413.PutFile',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413PutFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413PutFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.PutFile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413PutFile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutFile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413PutFileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413PutRepositoryTriggersMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers',
    '/#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413PutRepositoryTriggersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413PutRepositoryTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413PutRepositoryTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413PutRepositoryTriggersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413TagResourceMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.TagResource',
    '/#X-Amz-Target=CodeCommit_20150413.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413TagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413TestRepositoryTriggersMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
    '/#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413TestRepositoryTriggersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413TestRepositoryTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413TestRepositoryTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413TestRepositoryTriggersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UntagResource',
    '/#X-Amz-Target=CodeCommit_20150413.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413UntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdateCommentMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateComment',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateComment',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdateCommentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdateCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodeCommit_20150413.UpdateComment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdateComment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateComment']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413UpdateCommentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdateDefaultBranchMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdateDefaultBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdateDefaultBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdateDefaultBranch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413UpdateDefaultBranchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContentMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdatePullRequestDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdatePullRequestDescriptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestStatusMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdatePullRequestStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdatePullRequestStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdatePullRequestStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestTitleMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
    '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdatePullRequestTitleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdatePullRequestTitleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdatePullRequestTitle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdatePullRequestTitleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdateRepositoryDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetCodeCommit20150413UpdateRepositoryDescriptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetCodeCommit20150413UpdateRepositoryNameMutationKey() {
  return [
    '#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName',
    '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodeCommit20150413UpdateRepositoryNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodeCommit20150413UpdateRepositoryNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodeCommit20150413UpdateRepositoryName<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetCodeCommit20150413UpdateRepositoryNameMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
