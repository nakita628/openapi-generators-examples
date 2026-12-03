import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117DeleteHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
  ] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetAssignmentKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListHITsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117SendBonusKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings'] as const
}

export function getXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeKey() {
  return ['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType'] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequestMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ApproveAssignment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ApproveAssignment']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ApproveAssignmentMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorker<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.AssociateQualificationWithWorker']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117AssociateQualificationWithWorkerMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHITMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117CreateHIT<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']>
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHIT']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117CreateHITType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITTypeMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITWithHITType']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117CreateQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteHITMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteHITMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117DeleteHITMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117DeleteHIT<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']>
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteHIT']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117DeleteHITMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteQualificationType']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117DeleteQualificationTypeMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorker<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117GetAccountBalance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAccountBalance']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetAssignmentMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetAssignmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117GetAssignmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117GetAssignment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetAssignment']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117GetAssignmentMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURL<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetFileUploadURL']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117GetFileUploadURLMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetHITMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetHITMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117GetHITMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117GetHIT<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']>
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT']['post']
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
    const mutationDefaults = getPostXAmzTargetMTurkRequesterServiceV20170117GetHITMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationScore<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationScoreMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationType']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117GetQualificationTypeMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListAssignmentsForHIT']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHITMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListBonusPayments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListBonusPayments']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListBonusPaymentsMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListHITs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']>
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs']['post']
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
    const mutationDefaults = getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITsForQualificationType']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationTypeMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationRequests']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationRequestsMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHITMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITsMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkersWithQualificationType']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117ListWorkersWithQualificationTypeMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117NotifyWorkers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117NotifyWorkersMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117RejectAssignment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectAssignment']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117RejectAssignmentMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.RejectQualificationRequest']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequestMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117SendBonusMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117SendBonusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117SendBonusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117SendBonus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']>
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117SendBonusMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.SendTestEventNotification']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHITMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatusMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHIT<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateNotificationSettings']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsMutationOptions<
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

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeMutationKey() {
  return [
    '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType',
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType',
    'POST',
  ] as const
}

export function getPostXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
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
          (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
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
                (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateQualificationType']['post']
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
      getPostXAmzTargetMTurkRequesterServiceV20170117UpdateQualificationTypeMutationOptions<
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
